import { Plus, Smile, Send, X } from "lucide-react";
import EmojiPicker from "emoji-picker-react";
import { useRef, useState } from "react";

export default function MessageInput({ input, setInput, onSend }) {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  const fileInputRef = useRef(null);

 const handleSend = () => {
  if (input.trim() === "" && !selectedFile) return;

  onSend({
    text: input,
    file: selectedFile,
    previewUrl: previewUrl,
  });

  setSelectedFile(null);
  setPreviewUrl("");
  setShowEmojiPicker(false);
};

  return (
    <div className="p-4 border-t border-white/5 relative">
      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        onChange={(e) => {
          const file = e.target.files[0];

          if (file) {
            setSelectedFile(file);

            if (file.type.startsWith("image/")) {
              const imageUrl = URL.createObjectURL(file);
              setPreviewUrl(imageUrl);
            } else {
              setPreviewUrl("");
            }
          }
        }}
      />

      {showEmojiPicker && (
        <div className="absolute bottom-24 right-6 z-50 shadow-2xl rounded-2xl overflow-hidden">
          <EmojiPicker
            theme="dark"
            onEmojiClick={(emojiData) => {
              setInput(input + emojiData.emoji);
            }}
          />
        </div>
      )}

      {selectedFile && (
        <div className="mb-3 bg-[#111111] border border-white/5 rounded-xl px-4 py-3 text-xs text-gray-300">
          <div className="flex items-center justify-between">
            <span className="truncate">Attached: {selectedFile.name}</span>

            <button
              onClick={() => {
                setSelectedFile(null);
                setPreviewUrl("");
              }}
              className="text-gray-500 hover:text-red-400 transition"
            >
              <X size={16} />
            </button>
          </div>

          {previewUrl && (
            <img
              src={previewUrl}
              alt="preview"
              className="mt-3 max-h-40 rounded-xl object-cover"
            />
          )}
        </div>
      )}

      <div className="h-14 bg-[#111111] rounded-2xl flex items-center gap-4 px-4 border border-white/5">
        <button
          onClick={() => fileInputRef.current.click()}
          className="text-gray-400 hover:text-white transition duration-200"
        >
          <Plus size={20} />
        </button>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
          placeholder="Type a message..."
          className="flex-1 bg-transparent outline-none text-sm text-white placeholder:text-gray-500"
        />

        <button
          onClick={() => setShowEmojiPicker(!showEmojiPicker)}
          className="text-gray-400 hover:text-yellow-300 transition duration-200"
        >
          <Smile size={20} />
        </button>

        <button
          onClick={handleSend}
          className="h-10 w-10 rounded-xl bg-blue-300 text-black flex items-center justify-center hover:scale-105 hover:bg-blue-200 transition duration-200"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}