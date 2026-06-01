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

      setMessagesByUser((prev) => ({
        ...prev,
        [partnerId]: [...(prev[partnerId] || []), data],
      }));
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
  }, [selectedUser?._id, currentUser?._id]);

  // =========================
  // SEND MESSAGE
  // =========================
  const handleSendMessage = ({ text, file, previewUrl }) => {
    if (!selectedUser?._id) return;
    if (text.trim() === "" && !file) return;

    const newMessage = {
      id: Date.now(),
      senderId: currentUser._id,
      receiverId: selectedUser._id,
      message: text,
      fileName: file?.name || "",
      fileType: file?.type || "",
      imagePreview: previewUrl || "",
      createdAt: new Date(),
    };

    socket.emit("send_message", newMessage);

    setMessagesByUser((prev) => ({
      ...prev,
      [selectedUser._id]: [
        ...(prev[selectedUser._id] || []),
        newMessage,
      ],
    }));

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
    <div className="min-h-screen bg-[#111] text-white flex justify-center items-center">
      <div className="w-full max-w-6xl h-[80vh] bg-[#1f1f1f] flex rounded-2xl overflow-hidden">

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