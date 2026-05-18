import { useCallback, useEffect, useRef, useState } from "react";
import { UploadArea } from "../components/UploadArea";
import FileCard from "../components/FileCard";
import { Folder, ArrowLeft, Plus, X, Trash2, FolderUp } from "lucide-react";

export default function ProjectPage() {
  const [files, setFiles] = useState([]);
  const [folders, setFolders] = useState([]);
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [fileContent, setFileContent] = useState("");

  const folderInputRef = useRef(null);

  const createFolder = () => {
    const folderName = prompt("Enter folder name");
    if (!folderName) return;

    const newFolder = {
      id: Date.now(),
      name: folderName,
    };

    setFolders((prev) => [...prev, newFolder]);
  };

  const handleFilesUpload = useCallback(
    (uploadedFiles) => {
      const newFiles = uploadedFiles.map((file) => ({
        id: Date.now() + Math.random(),
        name: file.name,
        size: file.size,
        type: file.type,
        file,
        relativePath: file.webkitRelativePath || file.name,
        folderId: selectedFolder ? selectedFolder.id : null,
      }));

      setFiles((prev) => [...prev, ...newFiles]);
    },
    [selectedFolder]
  );

 const MAX_FOLDER_SIZE = 10 * 1024 * 1024; // 10 MB

const handleFolderUpload = (e) => {
  const uploadedFiles = Array.from(e.target.files);

  if (uploadedFiles.length === 0) return;

  // calculate total folder size
  const totalSize = uploadedFiles.reduce(
    (acc, file) => acc + file.size,
    0
  );

  // validation
  if (totalSize > MAX_FOLDER_SIZE) {
    alert("Folder size must not exceed 10 MB");
    e.target.value = "";
    return;
  }

  const firstFilePath = uploadedFiles[0].webkitRelativePath;
  const rootFolderName = firstFilePath.split("/")[0];

  let folderId;

  if (selectedFolder) {
    folderId = selectedFolder.id;
  } else {
    folderId = Date.now();

    const newFolder = {
      id: folderId,
      name: rootFolderName,
    };

    setFolders((prev) => [...prev, newFolder]);
  }

  const newFiles = uploadedFiles.map((file) => ({
    id: Date.now() + Math.random(),
    name: file.name,
    size: file.size,
    type: file.type,
    file,
    relativePath: file.webkitRelativePath,
    folderId,
  }));

  setFiles((prev) => [...prev, ...newFiles]);

  e.target.value = "";
};

  const handleDeleteFile = (fileId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this file?"
    );
    if (!confirmDelete) return;

    setFiles((prev) => prev.filter((file) => file.id !== fileId));

    if (selectedFile?.id === fileId) {
      setSelectedFile(null);
      setPreviewUrl(null);
      setFileContent("");
    }
  };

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
      <div className="mb-8">
        <p className="text-xs tracking-[0.3em] text-blue-400 font-bold">
          DEVCOLLAB / ASSETS
        </p>

        <h1 className="text-4xl font-black mt-2">Assets & Resources</h1>

        <p className="text-sm text-gray-500 mt-2">
          Manage folders, files, and live previews in one workspace.
        </p>
      </div>

      <input
        ref={folderInputRef}
        type="file"
        multiple
        webkitdirectory="true"
        directory="true"
        className="hidden"
        onChange={handleFolderUpload}
      />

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

        <div className="flex items-center gap-3">
          <button
            onClick={() => folderInputRef.current.click()}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-sm font-semibold transition shadow-lg shadow-purple-600/20"
          >
            <FolderUp size={16} />
            Upload Folder
          </button>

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
      </div>

      <div className="mb-8">
        <UploadArea onFilesUpload={handleFilesUpload} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-8">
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
                        {
                          files.filter((file) => file.folderId === folder.id)
                            .length
                        }{" "}
                        files
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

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
                  Upload files or folders using the buttons above
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {visibleFiles.map((file) => (
                  <div key={file.id} className="relative group">
                    <FileCard
                      file={file}
                      onClick={() => setSelectedFile(file)}
                    />

                    {file.relativePath && (
                      <p className="text-[11px] text-gray-500 mt-1 truncate px-2">
                        {file.relativePath}
                      </p>
                    )}

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteFile(file.id);
                      }}
                      className="absolute top-3 right-3 h-9 w-9 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-red-500 hover:text-white transition"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#151a23] to-[#0d1117] border border-white/10 rounded-3xl p-5 text-white min-h-[560px] xl:sticky xl:top-6 shadow-[0_25px_70px_rgba(0,0,0,0.45)]">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-bold tracking-[0.2em] text-gray-400">
              PREVIEW
            </h2>

            {selectedFile && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleDeleteFile(selectedFile.id)}
                  className="h-8 w-8 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 hover:text-white hover:bg-red-500 transition"
                >
                  <Trash2 size={15} />
                </button>

                <button
                  onClick={() => setSelectedFile(null)}
                  className="h-8 w-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-red-500/20 transition"
                >
                  <X size={15} />
                </button>
              </div>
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

                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500">Path</span>
                    <span className="text-gray-300 font-mono truncate">
                      {selectedFile.relativePath || selectedFile.name}
                    </span>
                  </div>
                </div>
              </div>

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