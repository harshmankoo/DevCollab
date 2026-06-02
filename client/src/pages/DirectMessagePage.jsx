console.log("🔥 DirectMessages page loaded");

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import UserList from "../components/chat/UserList";
import ChatHeader from "../components/chat/ChatHeader";
import MessageList from "../components/chat/MessageList";
import MessageInput from "../components/chat/MessageInput";
import { socket } from "../socket/socket";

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
        const res = await fetch("http://localhost:5000/api/users", {
          credentials: "include",
        });

        if (!res.ok) {
          const err = await res.json();
          console.log("❌ USERS API ERROR:", err);
          return;
        }

        const data = await res.json();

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
  }, [currentUser?._id]);

  // =========================
  // SOCKET SETUP
  // =========================
  useEffect(() => {
    if (!currentUser?._id) return;

    if (!socket.connected) socket.connect();

    socket.emit("add_user", currentUser._id);

    socket.on("receive_message", (data) => {
      const partnerId =
        data.senderId === currentUser._id
          ? data.receiverId
          : data.senderId;

      setMessagesByUser((prev) => {
        const list = prev[partnerId] || [];

        // Check duplicate by database ID
        const isDuplicate = list.some((m) => m._id && m._id === data._id);
        if (isDuplicate) return prev;

        // Check if there is a matching optimistic message to replace
        const tempMsgIndex = list.findIndex(
          (m) =>
            m._id &&
            m._id.startsWith("temp-") &&
            m.senderId === data.senderId &&
            m.receiverId === data.receiverId &&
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
          [partnerId]: newList,
        };
      });
    });

    socket.on("get_online_users", (ids) => {
      setOnlineUserIds(ids || []);
    });

    return () => {
      socket.off("receive_message");
      socket.off("get_online_users");
      socket.disconnect();
    };
  }, [currentUser?._id]);

  // =========================
  // FETCH MESSAGES
  // =========================
  useEffect(() => {
    if (!selectedUser?._id || !currentUser?._id) return;

    const fetchMessages = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/api/messages/${currentUser._id}/${selectedUser._id}`
        );

        const data = await res.json();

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
      senderId: currentUser._id,
      receiverId: selectedUser._id,
      message: text,
      fileName: file?.name || "",
      fileType: file?.type || "",
      imagePreview: previewUrl || "",
      createdAt: new Date().toISOString(),
    };

    socket.emit("send_message", newMessage);

    setMessagesByUser((prev) => {
      const list = prev[selectedUser._id] || [];
      const newList = [...list, newMessage];
      newList.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      return {
        ...prev,
        [selectedUser._id]: newList,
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