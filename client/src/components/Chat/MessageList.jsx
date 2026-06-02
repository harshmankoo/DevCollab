import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";

export default function MessageList({ messages = [], currentUser }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto px-6 py-6">
      <div className="space-y-8">
        {messages.map((msg) => (
          <MessageBubble
            key={msg._id || msg.id}
            message={msg.message || msg.text || ""}
            time={new Date(msg.createdAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
            fileName={msg.fileName}
            fileType={msg.fileType}
            imagePreview={msg.imagePreview}
            status={msg.status}
            isOwnMessage={msg.senderId === currentUser._id || msg.senderId === currentUser.id}
          />
        ))}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}
