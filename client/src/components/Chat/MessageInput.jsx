import { Plus, Smile, Send } from "lucide-react";

export default function MessageInput({ input, setInput, onSend }) {
  return (
    <div className="p-4 border-t border-white/5">
      <div className="h-14 bg-[#111111] rounded-2xl flex items-center gap-4 px-4">
        <button className="text-gray-400">
          <Plus size={20} />
        </button>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              onSend();
            }
          }}
          placeholder="Type a message..."
          className="flex-1 bg-transparent outline-none text-sm text-white placeholder:text-gray-500"
        />

        <button className="text-gray-400">
          <Smile size={20} />
        </button>

        <button
          onClick={onSend}
         
          className="h-10 w-10 rounded-xl bg-blue-300 text-black flex items-center justify-center"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
