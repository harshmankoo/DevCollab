import { X } from "lucide-react";
import { useState } from "react";

export default function FileDetailsModal({ files, onSave, onClose }) {
  const [formData, setFormData] = useState({
    title: files?.[0]?.name || "",
    description: "",
    category: "General",
    tags: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave({
      ...formData,
      tags: formData.tags
        ? formData.tags.split(",").map((tag) => tag.trim())
        : [],
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center px-4">
      <div className="w-full max-w-xl bg-[#111827] border border-white/10 rounded-3xl p-6 text-white shadow-2xl">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-xl font-bold">Add File Details</h2>
            <p className="text-xs text-gray-500 mt-1">
              Add details so other users can understand this file.
            </p>
          </div>

          <button
            onClick={onClose}
            className="h-9 w-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-red-500/20 transition"
          >
            <X size={17} />
          </button>
        </div>

        <div className="mb-5 bg-black/30 border border-white/10 rounded-2xl p-4">
          <p className="text-xs text-gray-500 mb-1">Selected files</p>

          <div className="space-y-1 max-h-24 overflow-y-auto">
            {files.map((file, index) => (
              <p key={index} className="text-sm text-gray-300 truncate">
                {file.name}
              </p>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-gray-400">
              Title
            </label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Example: Login API Documentation"
              className="mt-2 w-full h-11 rounded-xl bg-[#0b0f17] border border-white/10 px-4 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-400">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Write what this file is used for..."
              rows="4"
              className="mt-2 w-full rounded-xl bg-[#0b0f17] border border-white/10 px-4 py-3 text-sm outline-none resize-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-400">
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="mt-2 w-full h-11 rounded-xl bg-[#0b0f17] border border-white/10 px-4 text-sm outline-none focus:border-blue-500"
            >
              <option>General</option>
              <option>Frontend</option>
              <option>Backend</option>
              <option>Design</option>
              <option>Documentation</option>
              <option>Database</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-400">
              Tags
            </label>
            <input
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="auth, api, ui"
              className="mt-2 w-full h-11 rounded-xl bg-[#0b0f17] border border-white/10 px-4 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-gray-300 hover:text-white transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-sm font-semibold transition"
            >
              Save Details
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}