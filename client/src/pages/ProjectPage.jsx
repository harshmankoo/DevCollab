import { useState, useEffect } from "react";
import { UploadArea } from "../components/UploadArea";
import FileCard from "../components/FileCard";

export default function ProjectPage() {
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [fileContent, setFileContent] = useState("");

  const handleFilesUpload = (uploadedFiles) => {
    const newFiles = uploadedFiles.map((file) => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: file.size,
      type: file.type,
      file: file,
    }));

    setFiles((prevFiles) => [...prevFiles, ...newFiles]);
  };

  const clickedFileCard = (file) => {
    console.log("Clicked File:", file);
    setSelectedFile(file);
  };

  useEffect(() => {
    if (!selectedFile) return;

    setFileContent("");

    const url = URL.createObjectURL(selectedFile.file);
    setPreviewUrl(url);

    const isTextFile =
      selectedFile.type?.includes("text") ||
      selectedFile.name?.endsWith(".js") ||
      selectedFile.name?.endsWith(".jsx") ||
      selectedFile.name?.endsWith(".txt") ||
      selectedFile.name?.endsWith(".md") ||
      selectedFile.name?.endsWith(".json");

    if (isTextFile) {
      const reader = new FileReader();

      reader.onload = (e) => {
        setFileContent(e.target.result);
      };

      reader.readAsText(selectedFile.file);
    }

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [selectedFile]);

  return (
    <div className="w-full min-h-screen bg-[#0b0f17] p-8">
      
      {/* ═══ Header Section ═══ */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] font-bold tracking-[0.3em] text-blue-400">
            PROJECT / ASSETS
          </span>
        </div>
        <h1 className="text-4xl font-black text-white tracking-tight mb-2">
          Assets & Resources
        </h1>
        <p className="text-gray-500 text-sm">
          {files.length} {files.length === 1 ? 'file' : 'files'} uploaded
        </p>
      </div>

      {/* ═══ Upload Area ═══ */}
      <div className="mb-8">
        <UploadArea onFilesUpload={handleFilesUpload} />
      </div>

      {/* ═══ Main Content Grid ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* ── Files Section ── */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold tracking-[0.2em] text-gray-400">
              FILES
            </h2>
            <span className="text-xs text-gray-600">
              {files.length} items
            </span>
          </div>

          {files.length === 0 ? (
            <div className="bg-gradient-to-br from-gray-900/40 to-gray-900/20 border border-white/5 rounded-2xl p-16 text-center">
              <div className="text-gray-700 text-sm">
                No files uploaded yet
              </div>
              <div className="text-gray-800 text-xs mt-1">
                Upload files using the area above
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {files.map((file) => (
                <FileCard
                  key={file.id}
                  file={file}
                  onClick={() => clickedFileCard(file)}
                />
              ))}
            </div>
          )}
        </div>

        {/* ── Preview Panel ── */}
        <div className="bg-gradient-to-br from-[#151a23] to-[#0f1419] border border-white/10 rounded-2xl p-6 h-fit lg:sticky lg:top-6 shadow-2xl">
          
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-bold tracking-[0.2em] text-gray-400">
              PREVIEW
            </h3>
            {selectedFile && (
              <button
                onClick={() => setSelectedFile(null)}
                className="text-gray-500 hover:text-gray-300 transition text-xs"
              >
                Clear
              </button>
            )}
          </div>

          {!selectedFile ? (
            <div className="h-80 flex flex-col items-center justify-center text-center px-6">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                <svg
                  className="w-8 h-8 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <p className="text-gray-600 text-sm font-medium">
                No file selected
              </p>
              <p className="text-gray-700 text-xs mt-1">
                Click on any file to preview
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              
              {/* File Info */}
              <div className="bg-black/30 border border-white/5 rounded-xl p-4">
                <h4 className="text-white font-semibold text-sm mb-3 truncate">
                  {selectedFile.name}
                </h4>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">Type</span>
                    <span className="text-gray-300 font-mono">
                      {selectedFile.type || "Unknown"}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">Size</span>
                    <span className="text-gray-300 font-mono">
                      {(selectedFile.size / 1024).toFixed(1)} KB
                    </span>
                  </div>
                </div>
              </div>

              {/* Preview Content */}
              <div className="bg-black/30 border border-white/5 rounded-xl overflow-hidden">
                
                {/* Image Preview */}
                {selectedFile.type?.includes("image") && (
                  <div className="p-4">
                    <img
                      src={previewUrl}
                      alt={selectedFile.name}
                      className="w-full h-64 object-contain rounded-lg"
                    />
                  </div>
                )}

                {/* PDF Preview */}
                {selectedFile.type?.includes("pdf") && (
                  <iframe
                    src={previewUrl}
                    title={selectedFile.name}
                    className="w-full h-96 bg-white"
                  />
                )}

                {/* Text/Code Preview */}
                {(selectedFile.type?.includes("text") ||
                  selectedFile.name?.endsWith(".js") ||
                  selectedFile.name?.endsWith(".jsx") ||
                  selectedFile.name?.endsWith(".txt") ||
                  selectedFile.name?.endsWith(".md") ||
                  selectedFile.name?.endsWith(".json")) && (
                  <div className="p-4 max-h-96 overflow-auto">
                    <pre className="text-xs text-green-300 font-mono leading-relaxed whitespace-pre-wrap break-words">
                      {fileContent || (
                        <span className="text-gray-600">Loading...</span>
                      )}
                    </pre>
                  </div>
                )}

                {/* Unsupported File Type */}
                {!selectedFile.type?.includes("image") &&
                  !selectedFile.type?.includes("pdf") &&
                  !selectedFile.type?.includes("text") &&
                  !selectedFile.name?.endsWith(".js") &&
                  !selectedFile.name?.endsWith(".jsx") &&
                  !selectedFile.name?.endsWith(".txt") &&
                  !selectedFile.name?.endsWith(".md") &&
                  !selectedFile.name?.endsWith(".json") && (
                  <div className="p-8 text-center">
                    <p className="text-gray-600 text-sm">
                      Preview not available for this file type
                    </p>
                  </div>
                )}
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
}