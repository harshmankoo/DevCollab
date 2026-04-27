export default function FileCard({ file }) {
  return (
    <div className="bg-[#151a23] border border-white/10 rounded-2xl p-5 text-white shadow-[0_15px_35px_rgba(0,0,0,0.35)] hover:border-blue-500/40 hover:bg-[#1a202b] transition-all duration-300">
      
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-100">
            {file.name}
          </h2>
          <p className="text-sm text-gray-400">
            {file.type}
          </p>
        </div>

        <span className="text-xs px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
          {file.category}
        </span>
      </div>

      <div className="space-y-2 text-sm text-gray-400">
        <p>Size: <span className="text-gray-200">{file.size}</span></p>
        <p>Uploaded by: <span className="text-gray-200">{file.uploadedBy}</span></p>
        <p>Date: <span className="text-gray-200">{file.date}</span></p>
      </div>

      <button className="mt-5 w-full py-2 rounded-xl border border-white/10 text-sm font-medium text-gray-200 hover:bg-blue-600 hover:border-blue-600 hover:text-white transition">
        View File
      </button>
    </div>
  );
}