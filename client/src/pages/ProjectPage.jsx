import { useCallback, useEffect, useRef, useState } from "react";
import { UploadArea } from "../components/ProjectPageui/UploadArea";
import FileCard from "../components/ProjectPageui/FileCard";
import FileDetailsModal from "../components/ProjectPageui/FileDetailsModal";

import { Folder, ArrowLeft, Plus, X, Trash2, FolderUp } from "lucide-react";

import axiosInstance from "../api/axios"; 

// alias exported axios instance to `api` used throughout this file
const api = axiosInstance;

export default function ProjectPage() {
  // =========================
  // TEMP PROJECT ID
  // =========================

  const projectId = "6854c81f4a2b7d11e0ab1234";

  // =========================
  // STATES
  // =========================

  const [files, setFiles] = useState([]);
  const [folders, setFolders] = useState([]);

  const [selectedFolder, setSelectedFolder] = useState(null);

  const [selectedFile, setSelectedFile] = useState(null);

  const [previewUrl, setPreviewUrl] = useState(null);

  const [fileContent, setFileContent] = useState("");

  const [pendingFiles, setPendingFiles] = useState([]);

  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

  const [showFolderInput, setShowFolderInput] = useState(false);

  const [folderName, setFolderName] = useState("");
  const [folderUploadLoading, setFolderUploadLoading] = useState(false);
  const [folderUploadError, setFolderUploadError] = useState("");
  const [folderUploadProgress, setFolderUploadProgress] = useState({ uploaded: 0, total: 0 });
  const [folderDeletingId, setFolderDeletingId] = useState(null);
  const [folderDeleteError, setFolderDeleteError] = useState("");

  const folderInputRef = useRef(null);

  // =========================
  // FETCH FILES
  // =========================

  const fetchFiles = async () => {
    try {
      const res = await api.get(`/api/files/project/${projectId}`);

      setFiles(res.data);
    } catch (error) {
      console.log("Fetch Files Error:", error.response?.data || error.message);
    }
  };

  // =========================
  // FETCH FOLDERS
  // =========================

  const fetchFolders = async () => {
    try {
      const res = await api.get(`/api/folders/project/${projectId}`);

      setFolders(res.data);
    } catch (error) {
      console.log("Fetch Folder Error:", error.response?.data || error.message);
    }
  };

  // =========================
  // INITIAL LOAD
  // =========================

  useEffect(() => {
    fetchFiles();
    fetchFolders();
  }, []);

  // =========================
  // CREATE FOLDER
  // =========================

  const createFolder = async () => {
    if (!folderName.trim()) return;

    try {
      const res = await api.post("/api/folders", {
        name: folderName,
        description: "No description",
        projectId,
      });

      setFolders((prev) => [...prev, res.data]);

      setFolderName("");

      setShowFolderInput(false);
    } catch (error) {
      console.log(
        "Create Folder Error:",
        error.response?.data || error.message,
      );
    }
  };

  // =========================
  // OPEN DETAILS MODAL
  // =========================

  const handleFilesUpload = useCallback((uploadedFiles) => {
    if (!uploadedFiles.length) return;

    setPendingFiles(uploadedFiles);

    setIsDetailsModalOpen(true);
  }, []);

  // =========================
  // SAVE FILES
  // =========================

 const saveFilesWithDetails = async (details) => {
  console.log("PARENT SAVE TRIGGERED", details);

  try {
    const uploadedFiles = [];

    const tags = Array.isArray(details.tags)
      ? details.tags
      : String(details.tags || "")
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean);

    for (const file of pendingFiles) {
      const formData = new FormData();

      formData.append("file", file);
      formData.append("name", file.name);
      formData.append("title", details.title || file.name);
      formData.append(
        "description",
        details.description || "No description"
      );
      formData.append("category", details.category || "General");
      formData.append("tags", JSON.stringify(tags));
      formData.append("projectId", projectId);
      formData.append("folderId", selectedFolder?._id || "");
      formData.append("relativePath", file.webkitRelativePath || file.name);

      const res = await api.post("/api/files/upload", formData);

      uploadedFiles.push(res.data);
    }

    await fetchFiles();
  } catch (error) {
    console.log("Upload Error:", error.response?.data || error.message);
  } finally {
    setPendingFiles([]);
    setIsDetailsModalOpen(false);
  }
};

  // =========================
  // FOLDER UPLOAD
  // =========================

  const MAX_FOLDER_SIZE = 10 * 1024 * 1024;

  const handleFolderUpload = async (e) => {
    const input = e.target;
    const uploadedFiles = Array.from(input.files || []);

    if (!uploadedFiles.length) return;

    const totalSize = uploadedFiles.reduce((acc, file) => acc + file.size, 0);

    if (totalSize > MAX_FOLDER_SIZE) {
      setFolderUploadError("Folder size must not exceed 10MB.");
      input.value = "";
      return;
    }

    setFolderUploadError("");
    setFolderUploadLoading(true);
    setFolderUploadProgress({ uploaded: 0, total: uploadedFiles.length });

    let folderId = selectedFolder?._id;
    let createdFolder = null;
    const uploadedFileIds = [];

    try {
      if (!selectedFolder) {
        const firstFilePath =
          uploadedFiles[0].webkitRelativePath ||
          uploadedFiles[0].path ||
          uploadedFiles[0].name;

        const rootFolderName = firstFilePath.split("/")[0];
        const folderNameToCreate = folders.some(
          (folder) => folder.name === rootFolderName,
        )
          ? `${rootFolderName}-${Date.now()}`
          : rootFolderName;

        const folderRes = await api.post("/api/folders", {
          name: folderNameToCreate,
          description: "Uploaded Folder",
          projectId,
        });

        folderId = folderRes.data._id;
        createdFolder = folderRes.data;
        setFolders((prev) => [...prev, folderRes.data]);
        setSelectedFolder(folderRes.data);
      }

      for (let index = 0; index < uploadedFiles.length; index += 1) {
        const file = uploadedFiles[index];
        const relativePath =
          file.webkitRelativePath || file.path || file.name;

        const formData = new FormData();

        formData.append("file", file);
        formData.append("name", file.name);
        formData.append("title", file.name);
        formData.append("description", "Uploaded from folder");
        formData.append("category", "General");
        formData.append("projectId", projectId);
        formData.append("folderId", folderId);
        formData.append("relativePath", relativePath);

        const res = await api.post("/api/files/upload", formData);
        uploadedFileIds.push(res.data._id);

        setFolderUploadProgress({ uploaded: index + 1, total: uploadedFiles.length });
      }

      await fetchFiles();
      await fetchFolders();
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.response?.data ||
        error.message ||
        "Folder upload failed.";

      setFolderUploadError(errorMessage);

      if (uploadedFileIds.length > 0) {
        await Promise.all(
          uploadedFileIds.map(async (fileId) => {
            try {
              await api.delete(`/api/files/${fileId}`);
            } catch (cleanupError) {
              console.log("Cleanup file delete error:", cleanupError);
            }
          }),
        );
      }

      if (createdFolder) {
        try {
          await api.delete(`/api/folders/${createdFolder._id}`);
          setFolders((prev) =>
            prev.filter((folder) => folder._id !== createdFolder._id),
          );
          if (selectedFolder?._id === createdFolder._id) {
            setSelectedFolder(null);
          }
        } catch (cleanupError) {
          console.log("Cleanup folder delete error:", cleanupError);
        }
      }
    } finally {
      setFolderUploadLoading(false);
      setFolderUploadProgress({ uploaded: 0, total: 0 });
      input.value = "";
    }
  };

  // =========================
  // DELETE FILE
  // =========================

  const handleDeleteFile = async (fileId) => {
    const confirmDelete = window.confirm("Delete this file?");

    if (!confirmDelete) return;

    try {
      await api.delete(`/api/files/${fileId}`);

      setFiles((prev) => prev.filter((file) => file._id !== fileId));

      if (selectedFile?._id === fileId) {
        setSelectedFile(null);

        setPreviewUrl(null);

        setFileContent("");
      }
    } catch (error) {
      console.log("Delete Error:", error.response?.data || error.message);
    }
  };

  const handleDeleteFolder = async (folderId) => {
    const confirmDelete = window.confirm(
      "Delete this folder and all files inside it?",
    );

    if (!confirmDelete) return;

    try {
      setFolderDeletingId(folderId);
      setFolderDeleteError("");

      await api.delete(`/api/folders/${folderId}`);

      setFolders((prev) => prev.filter((folder) => folder._id !== folderId));
      setFiles((prev) =>
        prev.filter((file) => String(file.folder) !== String(folderId)),
      );

      if (selectedFolder?._id === folderId) {
        setSelectedFolder(null);
        setSelectedFile(null);
      }
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.response?.data ||
        error.message ||
        "Folder delete failed.";
      setFolderDeleteError(errorMessage);
    } finally {
      setFolderDeletingId(null);
    }
  };

  // =========================
  // SIDEBAR EVENT
  // =========================

  useEffect(() => {
    const handleSidebarFilesSelected = (event) => {
      const selectedFiles = event.detail?.files || [];

      if (selectedFiles.length > 0) {
        handleFilesUpload(selectedFiles);
      }
    };

    window.addEventListener(
      "devcollab:sidebar-files-selected",
      handleSidebarFilesSelected,
    );

    return () => {
      window.removeEventListener(
        "devcollab:sidebar-files-selected",
        handleSidebarFilesSelected,
      );
    };
  }, [handleFilesUpload]);

  // =========================
  // FILTER FILES
  // =========================

  const visibleFiles = files.filter((file) =>
    selectedFolder
      ? String(file.folder) === String(selectedFolder._id)
      : !file.folder,
  );

  // =========================
  // FILE PREVIEW
  // =========================

  useEffect(() => {
    if (!selectedFile) return;

    setPreviewUrl(null);

    setFileContent("");

    setPreviewUrl(selectedFile.fileUrl);

    const isTextFile =
      selectedFile.type?.includes("text") ||
      selectedFile.name?.endsWith(".js") ||
      selectedFile.name?.endsWith(".jsx") ||
      selectedFile.name?.endsWith(".json") ||
      selectedFile.name?.endsWith(".txt") ||
      selectedFile.name?.endsWith(".md");

    if (isTextFile && selectedFile.fileUrl) {
      fetch(selectedFile.fileUrl)
        .then((res) => res.text())
        .then((text) => setFileContent(text))
        .catch((err) => console.log(err));
    }
  }, [selectedFile]);

  // =========================
  // UI
  // =========================

  return (
    <div className="w-full min-h-screen bg-[#0b0f17] p-4 sm:p-8 text-white">
      {/* HEADER */}

      <div className="mb-8">
        <p className="text-xs tracking-[0.3em] text-blue-400 font-bold">
          DEVCOLLAB / ASSETS
        </p>

        <h1 className="text-4xl font-black mt-2">Assets & Resources</h1>

        <p className="text-sm text-gray-500 mt-2">
          Manage folders, files, and previews in one workspace.
        </p>
      </div>

      {/* HIDDEN INPUT */}

      <input
        ref={folderInputRef}
        type="file"
        multiple
        webkitdirectory="true"
        directory="true"
        className="hidden"
        onChange={handleFolderUpload}
      />

      {/* TOP BAR */}

      <div className="flex items-center justify-between mb-6 bg-[#111827] border border-white/10 rounded-2xl p-4">
        <div>
          {selectedFolder ? (
            <button
              onClick={() => {
                setSelectedFolder(null);

                setSelectedFile(null);
              }}
              className="flex items-center gap-2 text-sm text-blue-400"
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
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500"
          >
            <FolderUp size={16} />
            Upload Folder
          </button>

          {!selectedFolder && (
            <>
              {!showFolderInput ? (
                <button
                  onClick={() => setShowFolderInput(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500"
                >
                  <Plus size={16} />
                  New Folder
                </button>
              ) : (
                <div className="flex items-center gap-2 bg-[#0b1220] border border-white/10 rounded-xl p-2">
                  <input
                    type="text"
                    placeholder="Folder name"
                    value={folderName}
                    onChange={(e) => setFolderName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        createFolder();
                      }
                    }}
                    className="bg-transparent outline-none text-sm px-2"
                  />

                  <button
                    onClick={createFolder}
                    className="px-3 py-1 rounded-lg bg-blue-600"
                  >
                    Create
                  </button>

                  <button
                    onClick={() => {
                      setShowFolderInput(false);

                      setFolderName("");
                    }}
                    className="px-3 py-1 rounded-lg bg-red-500"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* UPLOAD AREA */}

      <div className="mb-8">
        <UploadArea onFilesUpload={handleFilesUpload} />
      </div>

      {(folderUploadLoading || folderUploadError || folderDeleteError) && (
        <div className="mb-4 rounded-2xl border border-white/10 bg-[#111827] p-4 text-sm">
          {folderUploadLoading && (
            <p className="text-blue-300">
              Uploading folder: {folderUploadProgress.uploaded}/
              {folderUploadProgress.total} files...
            </p>
          )}

          {folderUploadError && (
            <p className="text-red-400">{folderUploadError}</p>
          )}

          {folderDeleteError && (
            <p className="text-red-400">{folderDeleteError}</p>
          )}
        </div>
      )}

      {/* MAIN GRID */}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* LEFT */}

        <div className="xl:col-span-2 space-y-8">
          {/* FOLDERS */}

          {!selectedFolder && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm tracking-[0.2em] text-gray-400 font-bold">
                  FOLDERS
                </h2>

                <span className="text-xs text-gray-500">
                  {folders.length} folders
                </span>
              </div>

              {folders.length === 0 ? (
                <div className="bg-[#111827] border border-white/10 rounded-2xl p-10 text-center text-gray-500">
                  No folders yet
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {folders.map((folder) => (
                    <div
                      key={folder._id}
                      className="group relative bg-[#111827] border border-white/10 rounded-2xl p-5 hover:border-blue-500 transition"
                    >
                      <button
                        onClick={() => {
                          setSelectedFolder(folder);
                          setSelectedFile(null);
                        }}
                        className="absolute inset-0"
                        aria-label={`Open ${folder.name}`}
                        type="button"
                      />

                      <button
                        onClick={(event) => {
                          event.stopPropagation();
                          handleDeleteFolder(folder._id);
                        }}
                        className="absolute top-4 right-4 rounded-full bg-red-500/10 p-2 text-red-400 hover:bg-red-500/20"
                        disabled={folderDeletingId === folder._id}
                        aria-label={`Delete ${folder.name}`}
                      >
                        {folderDeletingId === folder._id ? (
                          <span className="text-xs">...</span>
                        ) : (
                          <Trash2 size={14} />
                        )}
                      </button>

                      <div className="h-12 w-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4">
                        <Folder className="text-blue-400" size={26} />
                      </div>

                      <h3 className="font-bold truncate">{folder.name}</h3>
                      <p className="text-xs text-gray-500 mt-1">
                        {files.filter(
                          (file) =>
                            String(file.folder) === String(folder._id),
                        ).length}{" "}
                        files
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
              <h2 className="text-sm tracking-[0.2em] text-gray-400 font-bold">
                FILES
              </h2>

              <span className="text-xs text-gray-500">
                {visibleFiles.length} files
              </span>
            </div>

            {visibleFiles.length === 0 ? (
              <div className="bg-[#111827] border border-white/10 rounded-2xl p-10 text-center">
                <p className="text-gray-500">No files uploaded</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {visibleFiles.map((file) => (
                  <div key={file._id} className="relative group">
                    <FileCard
                      file={file}
                      onClick={() => setSelectedFile(file)}
                    />

                    <button
                      onClick={(e) => {
                        e.stopPropagation();

                        handleDeleteFile(file._id);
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

        {/* PREVIEW */}

        <div className="bg-[#111827] border border-white/10 rounded-3xl p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm tracking-[0.2em] text-gray-400 font-bold">
              PREVIEW
            </h2>

            {selectedFile && (
              <button
                onClick={() => setSelectedFile(null)}
                className="h-8 w-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {!selectedFile ? (
            <div className="min-h-[200px] sm:min-h-[300px] flex items-center justify-center text-gray-500">
              No file selected
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-black/30 border border-white/10 rounded-2xl p-4">
                <h3 className="font-bold mb-2">{selectedFile.title}</h3>

                <p className="text-xs text-gray-400">
                  {selectedFile.description}
                </p>
              </div>

              <div className="bg-black/30 border border-white/10 rounded-2xl overflow-hidden min-h-[350px]">
                {selectedFile.type?.includes("image") && (
                  <img
                    src={previewUrl}
                    alt={selectedFile.name}
                    className="w-full max-h-[60vh] md:max-h-[350px] object-contain"
                  />
                )}

                {selectedFile.type?.includes("pdf") && (
                  <iframe
                    src={previewUrl}
                    title={selectedFile.name}
                    className="w-full max-h-[70vh] md:h-[420px]"
                  />
                )}

                {(selectedFile.type?.includes("text") ||
                  selectedFile.name?.endsWith(".js") ||
                  selectedFile.name?.endsWith(".jsx") ||
                  selectedFile.name?.endsWith(".json") ||
                  selectedFile.name?.endsWith(".txt") ||
                  selectedFile.name?.endsWith(".md")) && (
                  <pre className="max-h-[70vh] md:h-[420px] overflow-auto p-4 text-xs text-green-300 whitespace-pre-wrap">
                    {fileContent || "Loading..."}
                  </pre>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* MODAL */}

      {isDetailsModalOpen && (
        <FileDetailsModal
          files={pendingFiles}
          onSave={saveFilesWithDetails}
          onClose={() => {
            setPendingFiles([]);

            setIsDetailsModalOpen(false);
          }}
        />
      )}
    </div>
  );
}
