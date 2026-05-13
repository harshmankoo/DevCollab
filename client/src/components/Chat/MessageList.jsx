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
            key={msg.id}
            message={msg.message}
            time={msg.time}
            fileName={msg.fileName}
            fileType={msg.fileType}
            isOwnMessage={msg.senderId === currentUser.id}
          />
        ))}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}