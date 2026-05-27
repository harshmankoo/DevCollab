import { useState } from "react";
import { X } from "lucide-react";

export default function FileDetailsModal({
  files,
  onSave,
  onClose,
}) {
  const [title, setTitle] = useState(
    files[0]?.name || ""
  );

  const [description, setDescription] =
    useState("");

  const [category, setCategory] =
    useState("General");

  const [tags, setTags] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);

    try {
      await onSave({
        title,
        description,
        category,
        tags,
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-5">
      <div className="w-full max-w-3xl rounded-3xl border border-white/10 bg-[#0f172a] p-6 text-white">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold">
              Add File Details
            </h2>

            <p className="text-gray-400 mt-1">
              Add details so other users can
              understand this file.
            </p>
          </div>

          <button
            onClick={onClose}
            className="h-11 w-11 rounded-xl border border-white/10 flex items-center justify-center hover:bg-white/10"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-5">
          <div>
            <p className="text-sm text-gray-400 mb-2">
              Selected files
            </p>

            <div className="bg-black/30 rounded-2xl p-4 border border-white/10">
              {files.map((file) => (
                <p key={file.name}>{file.name}</p>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-400">
              Title
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              className="w-full mt-2 rounded-2xl bg-black/30 border border-white/10 p-4 outline-none"
            />
          </div>

          <div>
            <label className="text-sm text-gray-400">
              Description
            </label>

            <textarea
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              className="w-full mt-2 rounded-2xl bg-black/30 border border-white/10 p-4 outline-none min-h-[140px]"
            />
          </div>

          <div>
            <label className="text-sm text-gray-400">
              Category
            </label>

            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
              className="w-full mt-2 rounded-2xl bg-black/30 border border-white/10 p-4 outline-none"
            >
              <option>General</option>
              <option>Frontend</option>
              <option>Backend</option>
              <option>Database</option>
              <option>Design</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-400">
              Tags
            </label>

            <input
              type="text"
              placeholder="auth, api, react"
              value={tags}
              onChange={(e) =>
                setTags(e.target.value)
              }
              className="w-full mt-2 rounded-2xl bg-black/30 border border-white/10 p-4 outline-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              onClick={onClose}
              className="px-6 py-3 rounded-2xl bg-white/10 hover:bg-white/20"
            >
              Cancel
            </button>

            <button
              onClick={handleSave}
              disabled={isSaving}
              className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 font-semibold disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSaving ? "Saving..." : "Save Details"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}