import { Plus, Smile, Send } from "lucide-react";

export default function MessageInput() {
  return (
    <div className="p-6 bg-[#1b1b1b]">
      <div className="h-16 bg-[#0f0f0f] rounded-2xl flex items-center gap-4 px-5">
        <button className="h-9 w-9 rounded-full bg-[#2b2b2b] flex items-center justify-center text-gray-300 hover:bg-[#3a3a3a]">
          <Plus size={20} />
        </button>

        <input
          type="text"
          placeholder="Type a message..."
          className="flex-1 bg-transparent outline-none text-sm text-gray-300 placeholder-gray-500"
        />

        <Smile size={22} className="text-gray-400 cursor-pointer hover:text-white" />

        <button className="h-11 w-11 rounded-xl bg-blue-300 text-[#0b1b3b] flex items-center justify-center hover:bg-blue-200 transition">
          <Send size={20} />
        </button>
      </div>
    </div>
  );
}