console.log("🔥 DirectMessages page loaded");

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import UserList from "../components/Chat/UserList";
import ChatHeader from "../components/Chat/ChatHeader";
import MessageList from "../components/Chat/MessageList";
import MessageInput from "../components/Chat/MessageInput";
import { socket } from "../socket/socket";
import axiosInstance from "../api/axios";

export default function DirectMessages() {
  const navigate = useNavigate();

  // =========================
  // CURRENT USER (SAFE)
  // =========================
  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");

  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [input, setInput] = useState("");
  const [onlineUserIds, setOnlineUserIds] = useState([]);
  const [messagesByUser, setMessagesByUser] = useState({});

  // =========================
  // FETCH USERS
  // =========================
  useEffect(() => {
    if (!currentUser?._id) return;

    const fetchUsers = async () => {
      try {
        const res = await axiosInstance.get("/api/users");
        const data = res.data;


        if (!Array.isArray(data)) {
          console.log("❌ Invalid users response:", data);
          return;
        }

        const filtered = data.filter(
          (u) => u._id !== currentUser._id
        );

        setUsers(filtered);

        if (filtered.length > 0 && !selectedUser) {
          setSelectedUser(filtered[0]);
        }

      } catch (err) {
        console.log("❌ Fetch users error:", err);
      }
    };

    fetchUsers();
  }, [currentUser?._id, selectedUser?._id]);

  // =========================
  // SOCKET SETUP
  // =========================
  useEffect(() => {
    if (!currentUser?._id) return;

    // Ensure socket is connected before emitting add_user
    if (!socket.connected) {
      socket.connect();
    }

    const onConnect = () => {
      console.log("socket connected, emitting add_user for", currentUser._id);
      socket.emit("add_user", currentUser._id);
    };

    if (socket.connected) {
      socket.emit("add_user", currentUser._id);
    } else {
      socket.on("connect", onConnect);
    }

    socket.on("receive_message", (data) => {
      console.log("socket receive_message:", data);

      // normalize IDs to strings to avoid strict-equality issues
      const senderId = String(data.senderId);
      const receiverId = String(data.receiverId);
      const meId = String(currentUser._id);

      const partnerId = senderId === meId ? receiverId : senderId;
      const partnerKey = String(partnerId);

      setMessagesByUser((prev) => {
        const list = prev[partnerKey] || [];

        // Check duplicate by database ID
        const isDuplicate = list.some((m) => m._id && String(m._id) === String(data._id));
        if (isDuplicate) return prev;

        // Check if there is a matching optimistic message to replace
        const tempMsgIndex = list.findIndex(
          (m) =>
            m._id &&
            String(m._id).startsWith("temp-") &&
            String(m.senderId) === senderId &&
            String(m.receiverId) === receiverId &&
            m.message === data.message
        );

        let newList;
        if (tempMsgIndex !== -1) {
          newList = [...list];
          newList[tempMsgIndex] = data;
        } else {
          newList = [...list, data];
        }

        // Sort chronologically
        newList.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

        return {
          ...prev,
          [partnerKey]: newList,
        };
      });
    });

    // Delivery ack from server
    socket.on("message_status", (status) => {
      console.log("message_status:", status);
      // Mark last optimistic message as delivered for selectedUser
      setMessagesByUser((prev) => {
        const key = selectedUser?._id;
        if (!key) return prev;
        const list = prev[key] || [];
        const idx = list
          .map((m) => m._id)
          .lastIndexOf((id) => typeof id === "string" && id.startsWith("temp-"));

        // fallback: find last temp message
        let tempIndex = -1;
        for (let i = list.length - 1; i >= 0; i--) {
          if (typeof list[i]._id === "string" && list[i]._id.startsWith("temp-")) {
            tempIndex = i;
            break;
          }
        }

        if (tempIndex === -1) return prev;

        const newList = [...list];
        newList[tempIndex] = { ...newList[tempIndex], status: status.delivered ? "delivered" : "failed" };

        return { ...prev, [key]: newList };
      });
    });

    socket.on("get_online_users", (ids) => {
      setOnlineUserIds(ids || []);
    });

    return () => {
      socket.off("receive_message");
      socket.off("get_online_users");
      socket.off("message_status");
      socket.off("connect", onConnect);
      // Do not disconnect socket here to allow persistent connection across pages
    };
  }, [currentUser?._id]);

  // =========================
  // FETCH MESSAGES
  // =========================
  useEffect(() => {
    if (!selectedUser?._id || !currentUser?._id) return;

    const fetchMessages = async () => {
      try {
        const res = await axiosInstance.get(`/api/messages/${currentUser._id}/${selectedUser._id}`);
        const data = res.data;

        setMessagesByUser((prev) => ({
          ...prev,
          [selectedUser._id]: Array.isArray(data) ? data : [],
        }));
      } catch (err) {
        console.log("Message fetch error:", err);
      }
    };

    fetchMessages();
    setInput(""); // Reset input when switching chats/personas
  }, [selectedUser?._id, currentUser?._id]);

  // =========================
  // SEND MESSAGE
  // =========================
  const handleSendMessage = ({ text, file, previewUrl }) => {
    if (!selectedUser?._id) return;
    if (text.trim() === "" && !file) return;

    const tempId = `temp-${Date.now()}`;
    const newMessage = {
      _id: tempId,
      senderId: String(currentUser._id),
      receiverId: String(selectedUser._id),
      message: text,
      fileName: file?.name || "",
      fileType: file?.type || "",
      imagePreview: previewUrl || "",
      createdAt: new Date().toISOString(),
    };

    socket.emit("send_message", newMessage);

    setMessagesByUser((prev) => {
      const key = String(selectedUser._id);
      const list = prev[key] || [];
      const newList = [...list, newMessage];
      newList.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      return {
        ...prev,
        [key]: newList,
      };
    });

    setInput("");
  };

  // =========================
  // ONLINE STATUS FIX
  // =========================
  const usersWithOnlineStatus = users.map((u) => ({
    ...u,
    active: onlineUserIds.includes(String(u._id)) // ❌ FIXED (NO Number())
  }));

  const currentMessages =
    messagesByUser[selectedUser?._id] || [];

  // =========================
  // UI
  // =========================
  return (
    <div className="px-6 py-6 text-white flex justify-center items-center font-sans">
      <div className="w-full max-w-6xl h-[calc(100vh-12rem)] bg-[#0e1017] flex border border-white/[0.08] rounded-2xl overflow-hidden shadow-2xl">

        {/* LEFT SIDEBAR */}
        <UserList
          users={usersWithOnlineStatus}
          selectedUser={selectedUser}
          setSelectedUser={setSelectedUser}
        />

        {/* CHAT AREA */}
        <div className="flex-1 flex flex-col">

          <ChatHeader selectedUser={selectedUser} />

          <div className="flex-1 overflow-y-auto">
            <MessageList
              messages={currentMessages}
              currentUser={currentUser}
            />
          </div>

          <MessageInput
            input={input}
            setInput={setInput}
            onSend={handleSendMessage}
          />

        </div>
      </div>
    </div>
  );
}