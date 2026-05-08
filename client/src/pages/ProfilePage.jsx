import { useState, useRef } from "react";
import { Camera, X, Check, User, Briefcase, FileText, Zap, Globe, Pencil } from "lucide-react";

const defaultData = {
  name: "HARSHDEEP SINGH",
  role: "Senior Full-Stack Engineer",
  bio: "Senior Full-stack Engineer. Coffee enthusiast. Building the next generation of developer tools with a focus on modularity and user experience.",
  skills: "React, Node.js",
};

export default function ProfilePage() {
  const [profileData, setProfileData] = useState(defaultData);
  const [draft, setDraft] = useState(defaultData);
  const [isEditing, setIsEditing] = useState(false);
  const [avatarSrc, setAvatarSrc] = useState(null);
  const [avatarDraft, setAvatarDraft] = useState(null);
  const fileRef = useRef();

  const handleChange = (e) => {
    setDraft((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setAvatarDraft(url);
  };

  const handleSave = () => {
    setProfileData(draft);
    if (avatarDraft) setAvatarSrc(avatarDraft);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setDraft(profileData);
    setAvatarDraft(null);
    setIsEditing(false);
  };

  const startEditing = () => {
    setDraft(profileData);
    setAvatarDraft(null);
    setIsEditing(true);
  };

  const skills = profileData.skills.split(",").map((s) => s.trim()).filter(Boolean);
  const currentAvatar = isEditing ? avatarDraft || avatarSrc : avatarSrc;

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white p-8 flex flex-col gap-10">

      {/* ── TOP ROW: Profile Card + Stats ── */}
      <div className="flex gap-8 items-start">

        {/* ── PROFILE CARD ── */}
        <div className="flex-1 bg-[#1a1a1a] rounded-3xl overflow-hidden shadow-2xl border border-white/5">

          {/* Banner + Avatar */}
          <div className="relative">
            <div className="h-36 bg-gradient-to-br from-[#1e2a3a] via-[#1a2035] to-[#111827]" />

            {/* Avatar */}
            <div className="absolute left-8 -bottom-12">
              <div className="relative group w-24 h-24">
                <div className="w-24 h-24 rounded-2xl border-4 border-[#1a1a1a] overflow-hidden bg-gradient-to-br from-blue-500/30 to-slate-700/60 flex items-center justify-center">
                  {currentAvatar ? (
                    <img src={currentAvatar} alt="avatar" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-3xl font-bold text-white/40">
                      {(isEditing ? draft.name : profileData.name)?.[0] ?? "?"}
                    </span>
                  )}
                </div>

                {isEditing && (
                  <>
                    <button
                      onClick={() => fileRef.current.click()}
                      className="absolute inset-0 rounded-2xl bg-black/60 flex flex-col items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    >
                      <Camera size={20} className="text-white" />
                      <span className="text-[10px] text-white font-medium tracking-wide">CHANGE</span>
                    </button>
                    <input
                      ref={fileRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageChange}
                    />
                    <div
                      onClick={() => fileRef.current.click()}
                      className="absolute -bottom-1 -right-1 w-7 h-7 rounded-lg bg-blue-500 border-2 border-[#1a1a1a] flex items-center justify-center cursor-pointer hover:bg-blue-400 transition"
                    >
                      <Camera size={13} className="text-white" />
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Edit / Save / Cancel */}
            <div className="absolute right-6 bottom-4 flex gap-2">
              {isEditing ? (
                <>
                  <button
                    onClick={handleCancel}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:border-white/20 text-sm transition"
                  >
                    <X size={14} /> Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-500 hover:bg-blue-400 text-white text-sm font-semibold transition shadow-lg shadow-blue-500/20"
                  >
                    <Check size={14} /> Save
                  </button>
                </>
              ) : (
                <button
                  onClick={startEditing}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:bg-white/5 text-sm transition"
                >
                  <Pencil size={13} /> Edit Profile
                </button>
              )}
            </div>
          </div>

          {/* Body */}
          <div className="px-8 pt-16 pb-8">
            {isEditing ? (
              <div className="space-y-4">
                {/* Name & Role */}
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[11px] tracking-widest text-gray-500 font-semibold flex items-center gap-1.5">
                      <User size={11} /> NAME
                    </span>
                    <input
                      name="name"
                      value={draft.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="bg-[#111] border border-white/8 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-blue-400/60 focus:ring-1 focus:ring-blue-400/20 transition placeholder:text-gray-600"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[11px] tracking-widest text-gray-500 font-semibold flex items-center gap-1.5">
                      <Briefcase size={11} /> ROLE
                    </span>
                    <input
                      name="role"
                      value={draft.role}
                      onChange={handleChange}
                      placeholder="Your role"
                      className="bg-[#111] border border-white/8 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-blue-400/60 focus:ring-1 focus:ring-blue-400/20 transition placeholder:text-gray-600"
                    />
                  </label>
                </div>

                {/* Bio */}
                <label className="flex flex-col gap-1.5">
                  <span className="text-[11px] tracking-widest text-gray-500 font-semibold flex items-center gap-1.5">
                    <FileText size={11} /> BIO
                  </span>
                  <textarea
                    name="bio"
                    value={draft.bio}
                    onChange={handleChange}
                    placeholder="Write a short bio..."
                    rows={3}
                    className="bg-[#111] border border-white/8 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-blue-400/60 focus:ring-1 focus:ring-blue-400/20 transition resize-none placeholder:text-gray-600 leading-relaxed"
                  />
                </label>

                {/* Skills */}
                <label className="flex flex-col gap-1.5">
                  <span className="text-[11px] tracking-widest text-gray-500 font-semibold flex items-center gap-1.5">
                    <Zap size={11} /> SKILLS
                    <span className="text-gray-600 text-[10px] normal-case tracking-normal ml-1">comma separated</span>
                  </span>
                  <input
                    name="skills"
                    value={draft.skills}
                    onChange={handleChange}
                    placeholder="React, Node.js, TypeScript..."
                    className="bg-[#111] border border-white/8 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-blue-400/60 focus:ring-1 focus:ring-blue-400/20 transition placeholder:text-gray-600"
                  />
                  {draft.skills.trim() && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {draft.skills.split(",").map((s, i) =>
                        s.trim() ? (
                          <span key={i} className="bg-blue-500/10 border border-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-xs">
                            {s.trim()}
                          </span>
                        ) : null
                      )}
                    </div>
                  )}
                </label>
              </div>
            ) : (
              <div>
                <div className="mb-5">
                  <h2 className="text-2xl font-bold text-white tracking-tight leading-tight">
                    {profileData.name}
                  </h2>
                  <p className="text-sm tracking-[3px] text-blue-400/80 font-medium mt-1">
                    {profileData.role.toUpperCase()}
                  </p>
                </div>

                <p className="text-gray-400 text-sm leading-7 mb-6">{profileData.bio}</p>

                <div className="mb-6">
                  <p className="text-[11px] tracking-widest text-gray-600 font-semibold mb-3 flex items-center gap-1.5">
                    <Zap size={11} /> SKILLS
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill, i) => (
                      <span
                        key={i}
                        className="bg-white/5 border border-white/8 text-gray-300 px-4 py-1.5 rounded-full text-xs font-medium hover:bg-white/10 hover:border-white/15 transition"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/5 pt-5 flex items-center justify-between">
                  <button className="h-9 px-5 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:border-white/20 text-sm flex items-center gap-2 transition">
                    <Globe size={13} /> Public Profile
                  </button>
                  <span className="text-[11px] text-gray-700">
                    @{profileData.name.toLowerCase().replace(/\s+/g, "")}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── STATS CARDS ── */}
        <div className="w-[220px] flex flex-col gap-5 shrink-0">
          {[
            { label: "TOTAL CONTRIBUTIONS", value: "12,482" },
            { label: "ACTIVE PROJECTS", value: "14" },
            { label: "CERTIFICATIONS", value: "6" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-[#1b1b1b] border border-white/10 rounded-2xl p-6 flex flex-col justify-between h-32"
            >
              <span className="text-[11px] tracking-[3px] text-gray-400">{stat.label}</span>
              <h2 className="text-3xl font-bold">{stat.value}</h2>
            </div>
          ))}
        </div>
      </div>

      {/* ── RECENT ACTIVITY ── */}
      <div>
        <h1 className="text-2xl font-bold mb-5 tracking-wide">RECENT ACTIVITY</h1>
        <div className="bg-[#1b1b1b] border border-white/10 rounded-2xl p-6">
          <span className="text-xs text-gray-500">2 HOURS AGO</span>
          <h2 className="text-xl font-bold mt-2">Updated profile information</h2>
          <p className="text-gray-400 mt-2 text-sm leading-relaxed">
            User changed profile details, skills, role, and bio successfully.
          </p>
        </div>
      </div>

    </div>
  );
}