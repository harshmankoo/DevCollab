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
    <div className={`flex gap-4 ${isSent ? "justify-end" : "justify-start"}`}>
      {!isSent && (
        <img
          src={avatar}
          alt="avatar"
          className="h-9 w-9 rounded-lg object-cover mt-1"
        />
      )}

      <div
        className={`max-w-[70%] ${
          isSent ? "items-end" : "items-start"
        } flex flex-col`}
      >
        <div
          className={`rounded-2xl px-5 py-4 text-sm leading-relaxed ${
            isSent
              ? "bg-blue-400 text-[#09234d] rounded-br-md shadow-lg shadow-blue-500/20"
              : "bg-[#363636] text-gray-100 rounded-bl-md"
          }`}
        >
          {message && <p>{message}</p>}

          {imagePreview && (
            <img
              src={imagePreview}
              alt="preview"
              className="mt-3 rounded-xl max-h-60 object-cover"
            />
          )}

          {fileName && (
            <div className="mt-3 rounded-xl bg-black/30 px-4 py-3 text-xs">
              <p className="font-medium">📎 {fileName}</p>

              {fileType && <p className="mt-1 opacity-70">{fileType}</p>}
            </div>
          )}

          {code && (
            <pre className="mt-4 bg-[#080808] text-blue-300 rounded-lg p-4 text-xs overflow-x-auto">
              <code>{code}</code>
            </pre>
          )}
        </div>

        <div className="flex items-center gap-2 mt-2">
          {time && <span className="text-[11px] text-gray-500">{time}</span>}

          {isOwnMessage && status && (
            <span className="text-[11px] text-blue-400">{status}</span>
          )}
        </div>
      </div>
    </div>
  );
}