import { Upload } from "lucide-react";
import { useDropzone } from "react-dropzone";

export function UploadArea({ onFilesUpload }) {
  const onDrop = (acceptedFiles) => {
    onFilesUpload(acceptedFiles);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: true,
  });

  return (
    <div
      {...getRootProps()}
      className="w-full max-w-6xl min-h-40 py-10 bg-gray-900 border border-white/20 rounded-3xl flex justify-center items-center cursor-pointer hover:border-blue-500 transition"
    >
      <input {...getInputProps()} />

      <div className="flex justify-center items-center flex-col text-center px-6">
        <Upload className="text-blue-500 mb-3" size={28} />

        <h2 className="text-xl font-semibold text-gray-200">
          {isDragActive ? "Drop files here..." : "Drag and drop assets here"}
        </h2>

        <span className="text-xs text-gray-500 mt-2">
          Upload source files, design tokens, or documentation.
          <br />
          Supports PDF, ZIP, JPG, and Markdown files up to 50MB.
        </span>

        <button
          type="button"
          className="mt-5 h-8 px-5 text-sm font-medium bg-blue-600 hover:bg-blue-500 text-black rounded-lg"
        >
          Browse Local Files
        </button>
      </div>
    </div>
  );
}