import { useState , useEffect } from "react";
import { UploadArea } from "../components/UploadArea";
import FileCard from "../components/FileCard";

export default function ProjectPage() {

  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);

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


  

  return (
    <div className="w-full min-h-screen bg-[#0b0f17] p-6">

      {/* HEADER */}
      <div className="h-15 w-full bg-gray-800 rounded-lg flex flex-col gap-1 pl-6 justify-center mt-5">
        <h1 className="text-2xl text-gray-100 font-bold">
          Assets and Resources
        </h1>

        <span className="text-gray-400 text-sm">
          Total {files.length} Active Files
        </span>
      </div>

      {/* UPLOAD AREA */}
      <div className="mt-5">
        <UploadArea onFilesUpload={handleFilesUpload} />
      </div>

      {/* MAIN SECTION */}
      <div className="grid grid-cols-3 gap-6 mt-10">

        {/* FILES */}
        <div className="col-span-2">

          <h1 className="text-xl font-semibold mb-4 text-white">
            FILES
          </h1>

          <div className="grid grid-cols-2 gap-4">

            {files.map((file) => (
              <FileCard
                key={file.id}
                file={file}
                onClick={() => clickedFileCard(file)}
              />
            ))}

          </div>
        </div>

        {/* PREVIEW PANEL */}
        <div className="bg-[#151a23] border border-white/10 rounded-2xl p-6 text-white min-h-96">

          <h2 className="text-xl font-semibold mb-4">
            Preview
          </h2>

          {!selectedFile ? (

            <div className="h-72 flex items-center justify-center text-gray-400 text-sm">
              Select a file to preview
            </div>

          ) : (

            <div className="space-y-3">

              <h3 className="text-lg font-semibold text-gray-100">
                {selectedFile.name}
              </h3>

              <p className="text-sm text-gray-400">
                Type:{" "}
                <span className="text-gray-200">
                  {selectedFile.type || "Unknown"}
                </span>
              </p>

              <p className="text-sm text-gray-400">
                Size:{" "}
                <span className="text-gray-200">
                  {(selectedFile.size / 1024).toFixed(1)} KB
                </span>
              </p>

            </div>

          )}
        </div>
      </div>
    </div>
  );
}