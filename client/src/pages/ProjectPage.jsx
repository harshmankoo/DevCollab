import { useCallback, useEffect, useState } from "react";
import { UploadArea } from "../components/UploadArea";
import FileCard from "../components/FileCard";
import { Folder, ArrowLeft, Plus, X } from "lucide-react";

export default function ProjectPage() {
  const [files, setFiles] = useState([]);
  const [folders, setFolders] = useState([]);
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [fileContent, setFileContent] = useState("");

  const createFolder = () => {
    const folderName = prompt("Enter folder name");
    if (!folderName) return;

    const newFolder = {
      id: Date.now(),
      name: folderName,
    };

    setFolders((prev) => [...prev, newFolder]);
  };

  const handleFilesUpload = useCallback((uploadedFiles) => {
    const newFiles = uploadedFiles.map((file) => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: file.size,
      type: file.type,
      file: file,
      folderId: selectedFolder ? selectedFolder.id : null,
    }));

    setFiles((prev) => [...prev, ...newFiles]);
  }, [selectedFolder]);

  useEffect(() => {
    const handleSidebarFilesSelected = (event) => {
      const selectedFiles = event.detail?.files || [];

      if (selectedFiles.length > 0) {
        handleFilesUpload(selectedFiles);
      }
    };

    window.addEventListener(
      "devcollab:sidebar-files-selected",
      handleSidebarFilesSelected
    );

    return () => {
      window.removeEventListener(
        "devcollab:sidebar-files-selected",
        handleSidebarFilesSelected
      );
    };
  }, [handleFilesUpload]);

  const visibleFiles = files.filter((file) =>
    selectedFolder ? file.folderId === selectedFolder.id : file.folderId === null
  );

  useEffect(() => {
    if (!selectedFile) return;

    setPreviewUrl(null);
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
    <div className="w-full min-h-screen bg-[#0b0f17] p-8 text-white">
      {/* HEADER */}
      <div className="mb-8">
        <p className="text-xs tracking-[0.3em] text-blue-400 font-bold">
          DEVCOLLAB / ASSETS
        </p>

        <h1 className="text-4xl font-black mt-2">Assets & Resources</h1>

        <p className="text-sm text-gray-500 mt-2">
          Manage folders, files, and live previews in one workspace.
        </p>
      </div>

      {/* TOP ACTION BAR */}
      <div className="flex items-center justify-between mb-6 bg-[#111827] border border-white/10 rounded-2xl p-4">
        <div>
          {selectedFolder ? (
            <button
              onClick={() => {
                setSelectedFolder(null);
                setSelectedFile(null);
              }}
              className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300"
            >
              <ArrowLeft size={16} />
              Back to Root
            </button>
          ) : (
            <p className="text-sm text-gray-400">Root Workspace</p>
          )}

          <h2 className="text-xl font-bold mt-1">
            {selectedFolder ? selectedFolder.name : "Project Files"}
          </h2>
        </div>

        {!selectedFolder && (
          <button
            onClick={createFolder}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-sm font-semibold transition shadow-lg shadow-blue-600/20"
          >
            <Plus size={16} />
            New Folder
          </button>
        )}
      </div>

      {/* UPLOAD */}
      <div className="mb-8">
        <UploadArea onFilesUpload={handleFilesUpload} />
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* LEFT SIDE */}
        <div className="xl:col-span-2 space-y-8">
          {/* FOLDERS */}
          {!selectedFolder && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-bold tracking-[0.2em] text-gray-400">
                  FOLDERS
                </h2>
                <span className="text-xs text-gray-600">
                  {folders.length} folders
                </span>
              </div>

              {folders.length === 0 ? (
                <div className="bg-[#111827] border border-white/10 rounded-2xl p-10 text-center text-gray-500">
                  No folders created yet
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {folders.map((folder) => (
                    <div
                      key={folder.id}
                      onClick={() => {
                        setSelectedFolder(folder);
                        setSelectedFile(null);
                      }}
                      className="group cursor-pointer bg-gradient-to-br from-[#151a23] to-[#0d1117] border border-white/10 rounded-2xl p-5 hover:border-blue-500/50 hover:-translate-y-1 hover:shadow-blue-500/10 shadow-xl transition-all duration-300"
                    >
                      <div className="h-12 w-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition">
                        <Folder className="text-blue-400" size={28} />
                      </div>

                      <h3 className="font-bold text-gray-100 truncate">
                        {folder.name}
                      </h3>

                      <p className="text-xs text-gray-500 mt-1">
                        {files.filter((file) => file.folderId === folder.id).length} files
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* FILES */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold tracking-[0.2em] text-gray-400">
                {selectedFolder ? "FILES INSIDE FOLDER" : "ROOT FILES"}
              </h2>
              <span className="text-xs text-gray-600">
                {visibleFiles.length} files
              </span>
            </div>

            {visibleFiles.length === 0 ? (
              <div className="bg-[#111827] border border-white/10 rounded-2xl p-10 text-center">
                <p className="text-gray-500 text-sm">No files uploaded here</p>
                <p className="text-gray-700 text-xs mt-1">
                  Upload files using the upload area above
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {visibleFiles.map((file) => (
                  <FileCard
                    key={file.id}
                    file={file}
                    onClick={() => setSelectedFile(file)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* PREVIEW PANEL */}
        <div className="bg-gradient-to-br from-[#151a23] to-[#0d1117] border border-white/10 rounded-3xl p-5 text-white min-h-[560px] xl:sticky xl:top-6 shadow-[0_25px_70px_rgba(0,0,0,0.45)]">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-bold tracking-[0.2em] text-gray-400">
              PREVIEW
            </h2>

            {selectedFile && (
              <button
                onClick={() => setSelectedFile(null)}
                className="h-8 w-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-red-500/20 transition"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {!selectedFile ? (
            <div className="h-[460px] flex flex-col items-center justify-center text-center">
              <div className="h-16 w-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                <Folder className="text-gray-700" size={30} />
              </div>
              <p className="text-gray-500 text-sm font-medium">
                No file selected
              </p>
              <p className="text-gray-700 text-xs mt-1">
                Click any file to preview here
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* FILE INFO */}
              <div className="bg-black/35 border border-white/10 rounded-2xl p-4">
                <h3 className="text-white font-bold text-sm truncate mb-3">
                  {selectedFile.name}
                </h3>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500">Type</span>
                    <span className="text-gray-300 font-mono truncate">
                      {selectedFile.type || "Unknown"}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">Size</span>
                    <span className="text-gray-300 font-mono">
                      {(selectedFile.size / 1024).toFixed(1)} KB
                    </span>
                  </div>
                </div>
              </div>

              {/* PREVIEW CONTENT */}
              <div className="bg-black/40 border border-white/10 rounded-2xl overflow-hidden min-h-[340px]">
                {selectedFile.type?.includes("image") && (
                  <div className="p-4 h-[340px] flex items-center justify-center">
                    <img
                      src={previewUrl}
                      alt={selectedFile.name}
                      className="max-h-full w-full object-contain rounded-xl"
                    />
                  </div>
                )}

                {selectedFile.type?.includes("pdf") && (
                  <iframe
                    src={previewUrl}
                    title={selectedFile.name}
                    className="w-full h-[420px] bg-white"
                  />
                )}

                {(selectedFile.type?.includes("text") ||
                  selectedFile.name?.endsWith(".js") ||
                  selectedFile.name?.endsWith(".jsx") ||
                  selectedFile.name?.endsWith(".txt") ||
                  selectedFile.name?.endsWith(".md") ||
                  selectedFile.name?.endsWith(".json")) && (
                  <pre className="h-[420px] overflow-auto p-4 text-xs text-green-300 font-mono leading-relaxed whitespace-pre-wrap break-words">
                    {fileContent || "Loading..."}
                  </pre>
                )}

                {!selectedFile.type?.includes("image") &&
                  !selectedFile.type?.includes("pdf") &&
                  !selectedFile.type?.includes("text") &&
                  !selectedFile.name?.endsWith(".js") &&
                  !selectedFile.name?.endsWith(".jsx") &&
                  !selectedFile.name?.endsWith(".txt") &&
                  !selectedFile.name?.endsWith(".md") &&
                  !selectedFile.name?.endsWith(".json") && (
                    <div className="h-[340px] flex items-center justify-center text-center p-6">
                      <p className="text-gray-500 text-sm">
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
