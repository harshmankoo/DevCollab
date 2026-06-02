export default function MessageBubble({
  avatar,
  message,
  time,
  code,
  fileName,
  fileType,
  imagePreview,
  status,
  isOwnMessage,
}) {
  const isSent = isOwnMessage;

  return (
    <div className={`flex gap-3 w-full ${isSent ? "justify-end" : "justify-start"}`}>
      {!isSent && (
        <img
          src={avatar || "https://ui-avatars.com/api/?name=User&background=0D8ABC&color=fff"}
          alt="avatar"
          className="h-8 w-8 rounded-full object-cover mt-0.5 border border-white/10"
        />
      )}

      <div className={`max-w-[70%] md:max-w-[60%] flex flex-col ${isSent ? "items-end" : "items-start"}`}>
        <div
          className={`rounded-2xl px-4 py-2.5 text-[14px] leading-relaxed shadow-md ${
            isSent
              ? "bg-[#005c4b] text-[#e9edef] rounded-tr-none border border-[#005c4b]/30"
              : "bg-[#202c33] text-[#e9edef] rounded-tl-none border border-[#202c33]/30"
          }`}
        >
          {message && <p className="whitespace-pre-wrap break-words">{message}</p>}

          {imagePreview && (
            <img
              src={imagePreview}
              alt="preview"
              className="mt-2.5 rounded-xl max-h-60 object-cover w-full border border-black/20"
            />
          )}

          {fileName && (
            <div className="mt-2.5 rounded-xl bg-black/20 px-3.5 py-2.5 text-xs flex flex-col gap-1 border border-white/5">
              <p className="font-semibold flex items-center gap-1.5 truncate max-w-[200px]">
                📎 {fileName}
              </p>
              {fileType && <p className="opacity-70 text-[10px] uppercase tracking-wider">{fileType}</p>}
            </div>
          )}

          {code && (
            <pre className="mt-3 bg-[#080808]/60 text-emerald-400 rounded-lg p-3 text-xs overflow-x-auto border border-white/5 font-mono">
              <code>{code}</code>
            </pre>
          )}
        </div>

        {/* TIME AND STATUS ROW */}
        <div className="flex items-center gap-1.5 mt-1 px-1">
          {time && <span className="text-[10px] text-gray-500 font-medium tracking-wide">{time}</span>}

          {isSent && (
            <span className="text-[10px] text-emerald-400/90 font-semibold tracking-wide">
              {status || "✓"}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}