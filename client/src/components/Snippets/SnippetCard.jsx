import { Check, Clipboard, Code2, FileText, Trash2 } from "lucide-react";

function formatFileSize(size) {
  if (!size) return "0 KB";
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

export default function SnippetCard({
  snippet,
  onDeleteSnippet,
  onCopyCode,
  isCopied,
}) {
  const isFile = snippet.type === "file";
  const typeLabel = isFile ? snippet.fileType : snippet.language || "Code";

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[#111827] p-5 shadow-xl shadow-black/20 transition hover:-translate-y-1 hover:border-blue-400/40">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
            {isFile ? <FileText size={20} /> : <Code2 size={20} />}
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-base font-bold text-white">
              {snippet.title}
            </h3>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-300">
                {typeLabel || "Unknown"}
              </span>
              <span className="text-xs text-gray-500">{snippet.createdAt}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onDeleteSnippet(snippet.id)}
          className="rounded-lg p-2 text-gray-500 transition hover:bg-red-500/10 hover:text-red-300"
          title="Delete"
        >
          <Trash2 size={17} />
        </button>
      </div>

      <p className="mt-4 line-clamp-2 min-h-[40px] text-sm leading-5 text-gray-400">
        {snippet.description || "No description added yet."}
      </p>

      {isFile ? (
        <div className="mt-4 rounded-xl border border-white/10 bg-[#0b0f17] p-4">
          <p className="truncate font-mono text-sm text-gray-200">
            {snippet.fileName}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3 text-xs text-gray-500">
            <span>Type: {snippet.fileType || "Unknown"}</span>
            <span>Size: {formatFileSize(snippet.fileSize)}</span>
          </div>
        </div>
      ) : (
        <pre className="mt-4 max-h-44 overflow-hidden rounded-xl border border-white/10 bg-[#0b0f17] p-4 font-mono text-xs leading-relaxed text-gray-300">
          <code>{snippet.code}</code>
        </pre>
      )}

      {!isFile && (
        <button
          type="button"
          onClick={() => onCopyCode(snippet)}
          className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-semibold text-gray-300 transition hover:border-blue-400/50 hover:bg-blue-500/10 hover:text-blue-200"
        >
          {isCopied ? <Check size={17} /> : <Clipboard size={17} />}
          {isCopied ? "Copied" : "Copy Code"}
        </button>
      )}
    </article>
  );
}
