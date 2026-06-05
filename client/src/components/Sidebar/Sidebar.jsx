import { useRef, useState, useEffect } from "react";
import {
  Folder,
  User,
  Code,
  MessageCircle,
  LogOut,
  ListTodo,
  Copy,
  Check,
  Users,
  Sparkles,
} from "lucide-react";

import { NavLink, useLocation, useNavigate } from "react-router-dom";

import axiosInstance from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

function Sidebar() {

  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const fileInputRef = useRef(null);
  const [workspace, setWorkspace] = useState(null);
  const [copied, setCopied] = useState(false);

  const isProjectPage = location.pathname === "/projects";

  useEffect(() => {
    if (!user?.workspaceId) return;
    axiosInstance.get("/api/workspace/current")
      .then(res => setWorkspace(res.data))
      .catch(() => {});
  }, [user?.workspaceId]);

  const handleCopyInviteCode = async () => {
    if (!workspace?.inviteCode) return;
    try {
      await navigator.clipboard.writeText(workspace.inviteCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  // =========================
  // DASHBOARD
  // =========================

  const goToDashboard = () => {

    navigate("/dashboard");

  };

  // =========================
  // NEW PROJECT
  // =========================

  const handleNewProjectClick = () => {

    if (!isProjectPage) return;

    fileInputRef.current?.click();

  };

  // =========================
  // FILE SELECT
  // =========================

  const handleFileSelect = (event) => {

    const selectedFiles = Array.from(event.target.files || []);

    if (selectedFiles.length > 0) {

      window.dispatchEvent(
        new CustomEvent("devcollab:sidebar-files-selected", {
          detail: { files: selectedFiles },
        })
      );
    }

    event.target.value = "";

  };

  // =========================
  // LOGOUT
  // =========================

  const handleLogout = async () => {

    try {

      await axiosInstance.post("/api/auth/logout");

      navigate("/login");

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <div className="h-screen w-60 bg-[#090a0f] border-r border-white/[0.08] text-white flex flex-col justify-between p-6">
      <div>
        {/* LOGO */}
        <div className="mb-10 flex items-center justify-between">
          <div
            onClick={goToDashboard}
            className="flex items-center gap-2 select-none cursor-pointer"
          >
            <div className="h-6 w-[2.5px] bg-blue-600 rounded-full"></div>
            <h1 className="text-lg font-bold tracking-tight text-white">
              DevCollab<span className="text-blue-600">.</span>
            </h1>
          </div>
          <span className="text-[8px] font-bold tracking-widest text-slate-500 uppercase border border-white/[0.08] rounded px-1.5 py-0.5 select-none">
            v1.0.4
          </span>
        </div>

        {/* NAVIGATION */}
        <div className="flex flex-col gap-1.5">
          <NavLink
            to="/projects"
            className={({ isActive }) => `flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 text-xs font-bold uppercase tracking-wider ${isActive ? "bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.15)]" : "text-slate-400 border border-transparent hover:text-slate-200 hover:bg-white/[0.02]"}`}
          >
            <Folder size={15} />
            <span>Projects</span>
          </NavLink>

          <NavLink
            to="/dashboard"
            className={({ isActive }) => `flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 text-xs font-bold uppercase tracking-wider ${isActive ? "bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.15)]" : "text-slate-400 border border-transparent hover:text-slate-200 hover:bg-white/[0.02]"}`}
          >
            <Sparkles size={15} />
            <span>AI Assistant</span>
          </NavLink>

          <NavLink
            to="/profile"
            className={({ isActive }) => `flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 text-xs font-bold uppercase tracking-wider ${isActive ? "bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.15)]" : "text-slate-400 border border-transparent hover:text-slate-200 hover:bg-white/[0.02]"}`}
          >
            <User size={15} />
            <span>Profile</span>
          </NavLink>

          <NavLink
            to="/snippets"
            className={({ isActive }) => `flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 text-xs font-bold uppercase tracking-wider ${isActive ? "bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.15)]" : "text-slate-400 border border-transparent hover:text-slate-200 hover:bg-white/[0.02]"}`}
          >
            <Code size={15} />
            <span>Snippets</span>
          </NavLink>

          <NavLink
            to="/direct-messages"
            className={({ isActive }) => `flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 text-xs font-bold uppercase tracking-wider ${isActive ? "bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.15)]" : "text-slate-400 border border-transparent hover:text-slate-200 hover:bg-white/[0.02]"}`}
          >
            <MessageCircle size={15} />
            <span>Direct Messages</span>
          </NavLink>

          <NavLink
            to="/backlog"
            className={({ isActive }) => `flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 text-xs font-bold uppercase tracking-wider ${isActive ? "bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.15)]" : "text-slate-400 border border-transparent hover:text-slate-200 hover:bg-white/[0.02]"}`}
          >
            <ListTodo size={15} />
            <span>Backlog</span>
          </NavLink>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="space-y-4">
        {/* NEW PROJECT BUTTON */}
        {isProjectPage && (
          <>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              onChange={handleFileSelect}
              className="hidden"
            />
            <button
              type="button"
              onClick={handleNewProjectClick}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-widest shadow-lg shadow-blue-600/10 active:scale-[0.98] transition-all duration-200 cursor-pointer"
            >
              New Project
            </button>
          </>
        )}

        {/* WORKSPACE INVITE CODE */}
        {workspace && (
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3 space-y-2">
            <div className="flex items-center gap-2">
              <Users size={13} className="text-blue-400" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 truncate">
                {workspace.name || "My Workspace"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 font-mono text-xs font-bold tracking-[0.25em] text-white bg-[#090a0f] border border-white/[0.08] rounded-lg px-3 py-2 select-all">
                {workspace.inviteCode}
              </div>
              <button
                onClick={handleCopyInviteCode}
                title="Copy invite code"
                className={`p-2 rounded-lg border transition-all duration-200 ${
                  copied
                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                    : "bg-white/[0.03] border-white/[0.08] text-slate-400 hover:text-white hover:border-white/20"
                }`}
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
              </button>
            </div>
            <p className="text-[9px] text-slate-600 uppercase tracking-wider">
              Share this code to invite members
            </p>
          </div>
        )}

        {/* LOGOUT */}
        <button
          onClick={handleLogout}
          className="flex items-center w-full gap-3 pt-4 text-slate-400 border-t border-white/[0.08] hover:text-white transition duration-150 text-sm font-semibold cursor-pointer"
        >
          <LogOut size={16} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}

export default Sidebar;