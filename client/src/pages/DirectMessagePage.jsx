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
  useEffect(() => {
    socket.connect();

    socket.on("connect", () => {
      console.log("Connected:", socket.id);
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

    return () => {
      socket.off("connect");
      socket.off("receive_message");
      socket.disconnect();
    };
  }, []);

  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Alex Rivera",
      message: "The deploy pipeline is fixed now.",
      time: "2m ago",
      active: true,
      img: "https://i.pravatar.cc/100?img=12",
    },
    {
      id: 2,
      name: "Sarah Chen",
      message: "I've pushed the new React compone...",
      time: "1h ago",
      active: false,
      img: "https://i.pravatar.cc/100?img=32",
    },
    {
      id: 3,
      name: "Marcus Wright",
      message: "Check out this snippet I wrote.",
      time: "3h ago",
      active: true,
      unread: true,
      img: "https://i.pravatar.cc/100?img=56",
    },
    {
      id: 4,
      name: "Elena Popova",
      message: "Meeting starts in 15 minutes.",
      time: "5h ago",
      active: false,
      img: "https://i.pravatar.cc/100?img=47",
    },
    {
      id: 99,
      name: "Harshdeep",
      message: "Start chat with Harshdeep",
      time: "Now",
      active: true,
      img: "https://i.pravatar.cc/100?img=5",
    },
  ]);

  const [selectedUser, setSelectedUser] = useState(users[0]);
  const [input, setInput] = useState("");

  const [messagesByUser, setMessagesByUser] = useState({
    1: [
      {
        id: 1,
        senderId: 1,
        receiverId: 99,
        message: "Hey Alex here 👋",
        time: "10:15 AM",
      },
      {
        id: 2,
        senderId: 99,
        receiverId: 1,
        message: "Hey bro!",
        time: "10:16 AM",
      },
    ],
    2: [
      {
        id: 1,
        senderId: 2,
        receiverId: 99,
        message: "Sarah pushed new components.",
        time: "11:00 AM",
      },
    ],
    3: [
      {
        id: 1,
        senderId: 3,
        receiverId: 99,
        message: "Check this snippet.",
        time: "01:00 PM",
      },
    ],
    4: [
      {
        id: 1,
        senderId: 4,
        receiverId: 99,
        message: "Meeting in 15 mins.",
        time: "03:00 PM",
      },
    ],
  });

  const currentMessages = messagesByUser[selectedUser.id] || [];

  const handleSendMessage = (file) => {
    if (input.trim() === "" && !file) return;

    const newMessage = {
      id: Date.now(),
      senderId: currentUser.id,
      receiverId: selectedUser.id,
      message: input,
      fileName: file?.name || "",
      fileType: file?.type || "",
      time: "Now",
    };

    socket.emit("send_message", newMessage);

    //    setMessagesByUser((prev) => ({
    //   ...prev,
    //   [selectedUser.id]: [...(prev[selectedUser.id] || []), newMessage],
    // }));

    setUsers(
      users.map((user) =>
        user.id === selectedUser.id
          ? {
              ...user,
              message: input || file?.name || "Attachment",
              time: "Now",
            }
          : user,
      ),
    );

    setInput("");
  };

  return (
    <div className="min-h-screen bg-[#111111] text-white p-2 m-0 pt-0 flex items-center justify-center">
      <div className="w-full max-w-6xl h-[80vh] bg-[#1f1f1f] rounded-3xl overflow-hidden shadow-2xl flex border border-white/5">
        <UserList
          users={users}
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
