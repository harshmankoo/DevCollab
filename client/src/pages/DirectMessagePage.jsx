import { useState, useEffect } from "react";

import UserList from "../components/chat/UserList";
import ChatHeader from "../components/chat/ChatHeader";
import MessageList from "../components/chat/MessageList";
import MessageInput from "../components/chat/MessageInput";
import { socket } from "../socket/socket";

export default function DirectMessages() {
  const params = new URLSearchParams(window.location.search);
  const userId = Number(params.get("userId")) || 99;

  const currentUser = {
    id: userId,
    name: userId === 99 ? "Harshdeep" : "Alex Rivera",
  };

  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Alex Rivera",
      message: "Start chat with Alex",
      time: "Now",
      active: false,
      img: "https://i.pravatar.cc/100?img=12",
    },
    {
      id: 2,
      name: "Sarah Chen",
      message: "Start chat with Sarah",
      time: "Now",
      active: false,
      img: "https://i.pravatar.cc/100?img=32",
    },
    {
      id: 3,
      name: "Marcus Wright",
      message: "Start chat with Marcus",
      time: "Now",
      active: false,
      unread: true,
      img: "https://i.pravatar.cc/100?img=56",
    },
    {
      id: 4,
      name: "Elena Popova",
      message: "Start chat with Elena",
      time: "Now",
      active: false,
      img: "https://i.pravatar.cc/100?img=47",
    },
    {
      id: 99,
      name: "Harshdeep",
      message: "Start chat with Harshdeep",
      time: "Now",
      active: false,
      img: "https://i.pravatar.cc/100?img=5",
    },
  ]);

  const [selectedUser, setSelectedUser] = useState(users[0]);
  const [input, setInput] = useState("");
  const [onlineUserIds, setOnlineUserIds] = useState([]);
  const [messagesByUser, setMessagesByUser] = useState({});

  useEffect(() => {
    if (!socket.connected) {
      socket.connect();
    }

    socket.on("connect", () => {
      console.log("Connected:", socket.id);
      console.log("Current user:", currentUser.id);

      socket.emit("add_user", currentUser.id);
    });

    socket.on("receive_message", (data) => {
      console.log("Live message:", data);

      const chatPartnerId =
        data.senderId === currentUser.id ? data.receiverId : data.senderId;

      setMessagesByUser((prev) => ({
        ...prev,
        [chatPartnerId]: [...(prev[chatPartnerId] || []), data],
      }));
    });

    socket.on("get_online_users", (users) => {
      console.log("Online users from backend:", users);
      setOnlineUserIds(users.map(Number));
    });

    return () => {
      socket.off("connect");
      socket.off("receive_message");
      socket.off("get_online_users");
      socket.disconnect();
    };
  }, [currentUser.id]);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/messages/${currentUser.id}/${selectedUser.id}`,
        );

        const data = await response.json();

        setMessagesByUser((prev) => ({
          ...prev,
          [selectedUser.id]: data,
        }));
      } catch (error) {
        console.log("Fetch messages error:", error);
      }
    };

    fetchMessages();
  }, [selectedUser.id, currentUser.id]);

  const currentMessages = messagesByUser[selectedUser.id] || [];
  
  const handleSendMessage = ({ text, file, previewUrl }) => {
    if (text.trim() === "" && !file) return;

    const newMessage = {
      id: Date.now(),
      senderId: currentUser.id,
      receiverId: selectedUser.id,
      message: text,
      fileName: file?.name || "",
      fileType: file?.type || "",
      imagePreview: previewUrl || "",
      createdAt: new Date(),
      status: "delivered",
    };

    socket.emit("send_message", newMessage);

    setMessagesByUser((prev) => ({
      ...prev,
      [selectedUser.id]: [...(prev[selectedUser.id] || []), newMessage],
    }));

    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user.id === selectedUser.id
          ? {
              ...user,
              message: text || file?.name || "Attachment",
              time: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              }),
            }
          : user,
      ),
    );

    setInput("");
  };

  const usersWithOnlineStatus = users.map((user) => ({
    ...user,
    active: onlineUserIds.includes(user.id),
  }));

  return (
    <div className="min-h-screen bg-[#111111] text-white p-2 m-0 pt-0 flex items-center justify-center">
      <div className="w-full max-w-6xl h-[80vh] bg-[#1f1f1f] rounded-3xl overflow-hidden shadow-2xl flex border border-white/5">
        <UserList
          users={usersWithOnlineStatus}
          selectedUser={selectedUser}
          setSelectedUser={setSelectedUser}
        />

        <div className="flex-1 flex flex-col bg-[#1e1e1e] overflow-hidden">
          <ChatHeader selectedUser={selectedUser} />

          <div className="flex-1 overflow-y-auto">
            <MessageList messages={currentMessages} currentUser={currentUser} />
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
