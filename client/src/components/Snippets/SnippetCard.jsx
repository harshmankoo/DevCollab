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
    <article className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#0e1017] p-5 shadow-xl shadow-black/20 transition hover:-translate-y-0.5 hover:border-white/[0.18]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-300">
            {isFile ? <FileText size={18} /> : <Code2 size={18} />}
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold text-white">
              {snippet.title}
            </h3>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-400">
                {typeLabel || "Unknown"}
              </span>
              <span className="text-[10px] text-slate-500 font-medium">{snippet.createdAt}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onDeleteSnippet(snippet._id)}
          className="rounded-lg p-2 text-slate-500 transition hover:bg-red-500/10 hover:text-red-400 cursor-pointer"
          title="Delete"
        >
          <Trash2 size={15} />
        </button>
      </div>

      <p className="mt-4 line-clamp-2 min-h-[40px] text-xs leading-relaxed text-slate-400">
        {snippet.description || "No description added yet."}
      </p>

      {isFile ? (
        <div className="mt-4 rounded-xl border border-white/[0.08] bg-[#090a0f] p-4">
          <p className="truncate font-mono text-xs text-slate-300">
            {snippet.fileName}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3 text-[10px] font-medium text-slate-500">
            <span>Type: {snippet.fileType || "Unknown"}</span>
            <span>Size: {formatFileSize(snippet.fileSize)}</span>
          </div>
        </div>
      ) : (
        <pre className="mt-4 max-h-44 overflow-hidden rounded-xl border border-white/[0.08] bg-[#090a0f] p-4 font-mono text-xs leading-relaxed text-slate-400">
          <code>{snippet.code}</code>
        </pre>
      )}

      {!isFile && (
        <button
          type="button"
          onClick={() => onCopyCode(snippet)}
          className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-[#090a0f] hover:bg-blue-600/10 px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-blue-400 hover:border-blue-500/20 transition duration-150 cursor-pointer"
        >
          {isCopied ? <Check size={14} /> : <Clipboard size={14} />}
          {isCopied ? "Copied" : "Copy Code"}
        </button>
      )}
    </article>
  );
}
