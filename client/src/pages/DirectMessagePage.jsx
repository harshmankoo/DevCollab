import UserList from "../components/chat/UserList";
import ChatHeader from "../components/chat/ChatHeader";
import MessageList from "../components/chat/MessageList";
import MessageInput from "../components/chat/MessageInput";

export default function DirectMessages() {
  return (
    <div className="min-h-screen bg-[#111111] text-white p-6 flex items-center justify-center">
      <div className="w-full max-w-6xl h-[82vh] bg-[#1f1f1f] rounded-3xl overflow-hidden shadow-2xl flex border border-white/5">
        
        <UserList />

        <div className="flex-1 flex flex-col bg-[#1e1e1e]">
          <ChatHeader />

          <div className="flex-1 overflow-y-auto">
            <MessageList />
          </div>

          <MessageInput />
        </div>
      </div>
    </div>
  );
}