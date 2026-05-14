import { FileUp, Plus, X } from "lucide-react";
import { useState } from "react";

const emptyForm = {
  title: "",
  language: "",
  description: "",
  code: "",
};

export default function SnippetForm({ onAddSnippet }) {
  const [formData, setFormData] = useState(emptyForm);
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files?.[0] || null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.title.trim()) {
      setError("Please add a snippet title.");
      return;
    }

    if (!formData.code.trim() && !selectedFile) {
      setError("Please add code content or select a file.");
      return;
    }

    onAddSnippet({
      ...formData,
      file: selectedFile
        ? {
            name: selectedFile.name,
            type: selectedFile.type || "Unknown file",
            size: selectedFile.size,
          }
        : null,
    });

    setFormData(emptyForm);
    setSelectedFile(null);
    setError("");
    event.target.reset();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-[#111827] p-5 shadow-2xl shadow-black/20"
    >
      <div className="mb-5">
        <h2 className="text-lg font-bold text-white">Add Snippet</h2>
        <p className="mt-1 text-sm text-gray-400">
          Save reusable code or useful local file details.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label>
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
            Title
          </span>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="React auth hook"
            className="mt-2 h-11 w-full rounded-xl border border-white/10 bg-[#0b0f17] px-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-400/60"
          />
        </label>

        <label>
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
            Language
          </span>
          <input
            name="language"
            value={formData.language}
            onChange={handleChange}
            placeholder="JavaScript, Python, CSS..."
            className="mt-2 h-11 w-full rounded-xl border border-white/10 bg-[#0b0f17] px-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-400/60"
          />
        </label>
      </div>

      <label className="mt-4 block">
        <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          Description
        </span>
        <input
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="What this snippet is for"
          className="mt-2 h-11 w-full rounded-xl border border-white/10 bg-[#0b0f17] px-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-400/60"
        />
      </label>

      <label className="mt-4 block">
        <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          Code
        </span>
        <textarea
          name="code"
          value={formData.code}
          onChange={handleChange}
          placeholder="Paste code here..."
          rows={8}
          className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-[#0b0f17] px-4 py-3 font-mono text-sm leading-relaxed text-gray-200 outline-none transition placeholder:text-gray-600 focus:border-blue-400/60"
        />
      </label>

      <div className="mt-4 rounded-xl border border-dashed border-white/10 bg-[#0b0f17] p-4">
        <label className="flex cursor-pointer flex-col items-center justify-center gap-2 text-center text-sm text-gray-400 transition hover:text-blue-300">
          <FileUp size={24} className="text-blue-400" />
          <span>{selectedFile ? selectedFile.name : "Select a local file"}</span>
          <span className="text-xs text-gray-600">
            Metadata is saved locally. No backend upload yet.
          </span>
          <input type="file" onChange={handleFileChange} className="hidden" />
        </label>

        {selectedFile && (
          <button
            type="button"
            onClick={() => setSelectedFile(null)}
            className="mx-auto mt-3 flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-300 transition hover:border-red-400/50 hover:text-red-300"
          >
            <X size={14} />
            Remove file
          </button>
        )}
      </div>

      {error && <p className="mt-3 text-sm text-red-300">{error}</p>}

      <button
        type="submit"
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-400"
      >
        <Plus size={18} />
        Save Snippet
      </button>
    </form>
  );
}
