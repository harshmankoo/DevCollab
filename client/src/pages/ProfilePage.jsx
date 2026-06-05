import { useEffect, useRef, useState } from "react";
import axiosInstance from "../api/axios";
import {
  Briefcase,
  Camera,
  Check,
  FileText,
  FolderKanban,
  Globe,
  Pencil,
  Sparkles,
  UploadCloud,
  User,
  X,
  Zap,
} from "lucide-react";

const PROJECT_FILES_STORAGE_KEY = "devcollab_project_files";
const SNIPPETS_STORAGE_KEY = "devcollab_snippets";

const defaultData = {
  name: "HARSHDEEP SINGH",
  role: "Senior Full-Stack Engineer",
  bio: "Senior Full-stack Engineer. Coffee enthusiast. Building the next generation of developer tools with a focus on modularity and user experience.",
  skills: "React, Node.js",
};

function getStoredItemCount(key) {
  try {
    const savedData = JSON.parse(localStorage.getItem(key) || "[]");

    if (Array.isArray(savedData)) return savedData.length;
    if (Array.isArray(savedData?.files)) return savedData.files.length;
    if (Array.isArray(savedData?.items)) return savedData.items.length;

    return 0;
  } catch (error) {
    console.error(`Could not read ${key} from localStorage`, error);
    return 0;
  }
}

export default function ProfilePage() {
  const [profileData, setProfileData] = useState(null);
  const [draft, setDraft] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [avatarSrc, setAvatarSrc] = useState(null);
  const [avatarDraft, setAvatarDraft] = useState(null);
  const [stats, setStats] = useState({
    totalContributions: 0,
    activeProjects: 0,
  });
  const fileRef = useRef();


  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await axiosInstance.get("/api/profile");

      const user = res.data;

      setProfileData({
        name: user.name || "",
        role: user.role || "",
        bio: user.bio || "",
        skills: user.skills?.join(", ") || "",
        avatar: user.avatar || "",
      });

      setDraft({
        name: user.name || "",
        role: user.role || "",
        bio: user.bio || "",
        skills: user.skills?.join(", ") || "",
        avatar: user.avatar || "",
      });

      setAvatarSrc(user.avatar || "");
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    setStats({
      totalContributions: getStoredItemCount(PROJECT_FILES_STORAGE_KEY),
      activeProjects: getStoredItemCount(SNIPPETS_STORAGE_KEY),
    });
  }, []);

  const handleChange = (e) => {
    setDraft((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setAvatarDraft(file);

    setAvatarSrc(URL.createObjectURL(file));
  };

  const handleSave = async () => {
    try {
      const formData = new FormData();

      formData.append("name", draft.name);
      formData.append("role", draft.role);
      formData.append("bio", draft.bio);

      formData.append(
        "skills",
        JSON.stringify(
          draft.skills
            .split(",")
            .map((skill) => skill.trim())
            .filter(Boolean)
        )
      );

      if (avatarDraft instanceof File) {
        formData.append("avatar", avatarDraft);
      }

      const res = await axiosInstance.put(
        "/api/profile",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const user = res.data.user;

      setProfileData({
        name: user.name,
        role: user.role,
        bio: user.bio,
        skills: user.skills.join(", "),
        avatar: user.avatar,
      });

      setAvatarSrc(user.avatar);

      setIsEditing(false);

    } catch (error) {
      console.log(error);
    }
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

  const skills =
    profileData?.skills
      ?.split(",")
      .map((skill) => skill.trim())
      .filter(Boolean) || [];

  const currentAvatar =
    avatarSrc ||
    profileData?.avatar;

  if (!profileData || !draft) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Loading Profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent p-6 text-white lg:p-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <header>
          <p className="text-xs font-semibold tracking-[0.3em] text-blue-400">
            DEVCOLLAB / PROFILE
          </p>
          <h1 className="mt-3 text-3xl font-black tracking-tight md:text-4xl">
            Developer Profile
          </h1>
          <p className="mt-2 text-sm text-gray-400">
            Manage your public identity, role, skills, and workspace summary.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <aside className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {[
              {
                label: "Total Contributions",
                value: stats.totalContributions,
                helper: "Project files uploaded",
                icon: UploadCloud,
              },
              {
                label: "Active Projects",
                value: stats.activeProjects,
                helper: "Saved snippets/files",
                icon: FolderKanban,
              },
            ].map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="group rounded-2xl border border-white/10 bg-[#111827] p-5 shadow-xl shadow-black/20 transition hover:-translate-y-1 hover:border-blue-400/40"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                      <Icon size={20} />
                    </div>
                    <Sparkles
                      size={16}
                      className="text-gray-600 transition group-hover:text-blue-400"
                    />
                  </div>
                  <p className="text-3xl font-black text-white">{stat.value}</p>
                  <p className="mt-2 text-sm font-semibold text-gray-300">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">{stat.helper}</p>
                </div>
              );
            })}
          </aside>

          <section className="overflow-hidden rounded-3xl border border-white/10 bg-[#111827] shadow-2xl shadow-black/30">
            <div className="relative">
              <div className="h-40 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.35),transparent_35%),linear-gradient(135deg,#172033,#111827_45%,#0b0f17)]" />

              <div className="absolute left-6 -bottom-12 sm:left-8">
                <div className="group relative h-24 w-24">
                  <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border-4 border-[#111827] bg-gradient-to-br from-blue-500/40 to-slate-700/70 shadow-2xl">
                    {currentAvatar ? (
                      <img
                        src={currentAvatar}
                        alt="avatar"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-3xl font-bold text-white/40">
                        {(isEditing ? draft.name : profileData.name)?.[0] ??
                          "?"}
                      </span>
                    )}
                  </div>

                  {isEditing && (
                    <>
                      <button
                        onClick={() => fileRef.current.click()}
                        className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl bg-black/60 opacity-0 transition-opacity group-hover:opacity-100"
                      >
                        <Camera size={20} className="text-white" />
                        <span className="text-[10px] font-medium tracking-wide text-white">
                          CHANGE
                        </span>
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
                        className="absolute -bottom-1 -right-1 flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border-2 border-[#111827] bg-blue-500 transition hover:bg-blue-400"
                      >
                        <Camera size={13} className="text-white" />
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="absolute bottom-4 right-4 flex gap-2 sm:right-6">
                {isEditing ? (
                  <>
                    <button
                      onClick={handleCancel}
                      className="flex items-center gap-1.5 rounded-xl border border-white/10 px-4 py-2 text-sm text-gray-300 transition hover:border-white/20 hover:bg-white/5 hover:text-white"
                    >
                      <X size={14} /> Cancel
                    </button>
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-1.5 rounded-xl bg-blue-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-400"
                    >
                      <Check size={14} /> Save
                    </button>
                  </>
                ) : (
                  <button
                    onClick={startEditing}
                    className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-black/20 px-4 py-2 text-sm text-gray-300 backdrop-blur transition hover:bg-white/10 hover:text-white"
                  >
                    <Pencil size={13} /> Edit Profile
                  </button>
                )}
              </div>
            </div>

            <div className="px-6 pb-8 pt-16 sm:px-8">
              {isEditing ? (
                <div className="space-y-4">
                  <div className="grid gap-3 md:grid-cols-2">
                    <label className="flex flex-col gap-1.5">
                      <span className="flex items-center gap-1.5 text-[11px] font-semibold tracking-widest text-gray-500">
                        <User size={11} /> NAME
                      </span>
                      <input
                        name="name"
                        value={draft.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="rounded-xl border border-white/10 bg-[#0b0f17] px-4 py-2.5 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-400/60 focus:ring-1 focus:ring-blue-400/20"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="flex items-center gap-1.5 text-[11px] font-semibold tracking-widest text-gray-500">
                        <Briefcase size={11} /> ROLE
                      </span>
                      <input
                        name="role"
                        value={draft.role}
                        onChange={handleChange}
                        placeholder="Your role"
                        className="rounded-xl border border-white/10 bg-[#0b0f17] px-4 py-2.5 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-400/60 focus:ring-1 focus:ring-blue-400/20"
                      />
                    </label>
                  </div>

                  <label className="flex flex-col gap-1.5">
                    <span className="flex items-center gap-1.5 text-[11px] font-semibold tracking-widest text-gray-500">
                      <FileText size={11} /> BIO
                    </span>
                    <textarea
                      name="bio"
                      value={draft.bio}
                      onChange={handleChange}
                      placeholder="Write a short bio..."
                      rows={3}
                      className="resize-none rounded-xl border border-white/10 bg-[#0b0f17] px-4 py-3 text-sm leading-relaxed text-white outline-none transition placeholder:text-gray-600 focus:border-blue-400/60 focus:ring-1 focus:ring-blue-400/20"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="flex items-center gap-1.5 text-[11px] font-semibold tracking-widest text-gray-500">
                      <Zap size={11} /> SKILLS
                      <span className="ml-1 text-[10px] normal-case tracking-normal text-gray-600">
                        comma separated
                      </span>
                    </span>
                    <input
                      name="skills"
                      value={draft.skills}
                      onChange={handleChange}
                      placeholder="React, Node.js, TypeScript..."
                      className="rounded-xl border border-white/10 bg-[#0b0f17] px-4 py-2.5 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-400/60 focus:ring-1 focus:ring-blue-400/20"
                    />

                    {draft.skills.trim() && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {draft.skills.split(",").map((skill, index) =>
                          skill.trim() ? (
                            <span
                              key={index}
                              className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs text-blue-300"
                            >
                              {skill.trim()}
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
                    <h2 className="text-2xl font-bold leading-tight tracking-tight text-white">
                      {profileData.name}
                    </h2>
                    <p className="mt-1 text-sm font-medium tracking-[3px] text-blue-400/80">
                      {profileData.role?.toUpperCase() || "NO ROLE"}
                    </p>
                  </div>

                  <p className="mb-6 max-w-3xl text-sm leading-7 text-gray-400">
                    {profileData.bio}
                  </p>

                  <div className="mb-6">
                    <p className="mb-3 flex items-center gap-1.5 text-[11px] font-semibold tracking-widest text-gray-500">
                      <Zap size={11} /> SKILLS
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill, index) => (
                        <span
                          key={index}
                          className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-gray-300 transition hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-blue-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-5">
                    <button className="flex h-9 items-center gap-2 rounded-xl border border-white/10 px-5 text-sm text-gray-400 transition hover:border-white/20 hover:text-white">
                      <Globe size={13} /> Public Profile
                    </button>
                    <span className="text-[11px] text-gray-600">
                      @{profileData.name.toLowerCase().replace(/\s+/g, "")}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>

        <section>
          <h2 className="mb-5 text-xl font-bold tracking-wide text-white">
            RECENT ACTIVITY
          </h2>
          <div className="rounded-2xl border border-white/10 bg-[#111827] p-6 shadow-xl shadow-black/20 transition hover:border-blue-400/30">
            <span className="text-xs text-gray-500">2 HOURS AGO</span>
            <h3 className="mt-2 text-xl font-bold">
              Updated profile information
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-400">
              User changed profile details, skills, role, and bio successfully.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}