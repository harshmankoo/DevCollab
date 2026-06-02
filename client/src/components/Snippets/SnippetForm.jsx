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
      className="rounded-2xl border border-white/[0.08] bg-[#0e1017] p-6 shadow-2xl shadow-black/40"
    >
      <div className="mb-6">
        <h2 className="text-xl font-bold tracking-tight text-white">Add Snippet</h2>
        <p className="mt-1 text-xs text-slate-400">
          Save reusable code or useful local file details.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Title
          </span>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="React auth hook"
            className="mt-2 h-10 w-full rounded-lg border border-white/[0.08] bg-[#090a0f] px-4 text-xs text-white placeholder-slate-700 outline-none transition duration-150 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50"
          />
        </label>

        <label className="block">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Language
          </span>
          <input
            name="language"
            value={formData.language}
            onChange={handleChange}
            placeholder="JavaScript, Python, CSS..."
            className="mt-2 h-10 w-full rounded-lg border border-white/[0.08] bg-[#090a0f] px-4 text-xs text-white placeholder-slate-700 outline-none transition duration-150 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50"
          />
        </label>
      </div>

      <label className="mt-4 block">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Description
        </span>
        <input
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="What this snippet is for"
          className="mt-2 h-10 w-full rounded-lg border border-white/[0.08] bg-[#090a0f] px-4 text-xs text-white placeholder-slate-700 outline-none transition duration-150 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50"
        />
      </label>

      <label className="mt-4 block">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Code
        </span>
        <textarea
          name="code"
          value={formData.code}
          onChange={handleChange}
          placeholder="Paste code here..."
          rows={8}
          className="mt-2 w-full resize-y rounded-lg border border-white/[0.08] bg-[#090a0f] px-4 py-3 font-mono text-xs leading-relaxed text-slate-300 placeholder-slate-700 outline-none transition duration-150 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50"
        />
      </label>

      <div className="mt-4 rounded-xl border border-dashed border-white/[0.08] bg-[#090a0f] p-5 select-none">
        <label className="flex cursor-pointer flex-col items-center justify-center gap-2 text-center text-xs text-slate-400 transition hover:text-blue-400">
          <FileUp size={20} className="text-blue-500 animate-pulse" />
          <span className="font-semibold">{selectedFile ? selectedFile.name : "Select a local file"}</span>
          <span className="text-[10px] text-slate-600">
            Metadata is saved locally. No backend upload yet.
          </span>
          <input type="file" onChange={handleFileChange} className="hidden" />
        </label>

        {selectedFile && (
          <button
            type="button"
            onClick={() => setSelectedFile(null)}
            className="mx-auto mt-3 flex items-center gap-2 rounded-lg border border-white/[0.08] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 hover:border-red-500/20 hover:text-red-400 transition cursor-pointer"
          >
            <X size={12} />
            Remove file
          </button>
        )}
      </div>

      {error && <p className="mt-3 text-xs font-semibold text-red-400">{error}</p>}

      <button
        type="submit"
        className="mt-5 flex w-full items-center justify-center gap-2 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-widest shadow-lg shadow-blue-600/10 active:scale-[0.98] transition-all duration-200 cursor-pointer"
      >
        <Plus size={14} />
        Save Snippet
      </button>
    </form>
  );
}
