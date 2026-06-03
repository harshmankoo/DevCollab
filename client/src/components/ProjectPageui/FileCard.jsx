import { FileText, Image, FileArchive, Code2 } from "lucide-react";

export default function FileCard({ file, onClick }) {
  const getIcon = () => {
    if (file.type?.includes("image")) {
      return <Image className="text-pink-400" />;
    }

    if (file.type?.includes("zip")) {
      return <FileArchive className="text-yellow-400" />;
    }

    if (
      file.type?.includes("javascript") ||
      file.name?.endsWith(".jsx") ||
      file.name?.endsWith(".js")
    ) {
      return <Code2 className="text-green-400" />;
    }

    return <FileText className="text-blue-400" />;
  };

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer bg-[#151a23] border border-white/10 rounded-2xl p-5 text-white
      shadow-lg hover:shadow-blue-500/10 hover:-translate-y-1
      hover:border-blue-500/40 hover:bg-[#1a202b]
      transition-all duration-300"
    >
      <div className="flex items-center gap-4 mb-4">
        <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition">
          {getIcon()}
        </div>

        <div className="flex flex-col overflow-hidden">
          <h2 className="text-md font-semibold text-gray-100 truncate">
            {file.title || file.name}
          </h2>

          <span className="text-xs text-gray-400 truncate">
            {file.category || "General"}
          </span>

          {file.relativePath && file.relativePath !== file.name && (
            <span className="text-xs text-gray-400 truncate">
              {file.relativePath}
            </span>
          )}
        </div>
      </div>

      <p className="text-sm text-gray-400 line-clamp-2 mb-4">
        {file.description || "No description added"}
      </p>

      {file.tags?.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {file.tags.map((tag, index) => (
            <span
              key={index}
              className="text-[11px] px-2 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-y-2 text-xs text-gray-400">
        <p>
          Size:{" "}
          <span className="text-gray-200">
            {(file.size / 1024).toFixed(1)} KB
          </span>
        </p>

        <p>
          By: <span className="text-gray-200">{file.uploadedBy || "You"}</span>
        </p>

        <p>
          Date:{" "}
          <span className="text-gray-200">{file.uploadedAt || "Today"}</span>
        </p>

        <p>
          Type: <span className="text-gray-200">File</span>
        </p>
      </div>

      <div className="mt-5 flex gap-3">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
          className="flex-1 py-2 rounded-xl bg-white/5 border border-white/10
          text-sm font-medium text-gray-200
          hover:bg-blue-600 hover:border-blue-600 hover:text-white
          transition"
        >
          View File
        </button>

        <button
          onClick={async (e) => {
            e.stopPropagation();

            if (!file || !file.fileUrl) {
              alert("File is not available for download.");
              return;
            }

            try {
              const response = await fetch(file.fileUrl, { method: "GET" });

              if (!response.ok) {
                throw new Error(`Network response was not ok: ${response.status}`);
              }

              const blob = await response.blob();

              const downloadName = file.name || file.title || "download";

              const blobUrl = window.URL.createObjectURL(blob);

              const a = document.createElement("a");
              a.href = blobUrl;
              a.download = downloadName;
              document.body.appendChild(a);
              a.click();
              a.remove();

              // cleanup
              setTimeout(() => window.URL.revokeObjectURL(blobUrl), 1000);
            } catch (err) {
              console.error("Download failed:", err);
              // Fallback: open file in new tab/window
              try {
                window.open(file.fileUrl, "_blank", "noopener,noreferrer");
              } catch (_) {
                alert("Failed to download file. Please try opening it in a new tab.");
              }
            }
          }}
          className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm font-medium text-gray-200 hover:bg-green-600 hover:border-green-600 hover:text-white transition"
        >
          Download
        </button>
      </div>
    </div>
  );
}