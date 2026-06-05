import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Link as LinkIcon, ArrowRight } from "lucide-react";
import LandingPageImg from "../Images/LandingPage.jpg";
import axiosInstance from "../api/axios";
import { useAuth } from "../context/AuthContext";

function WorkspaceSelection() {
  const navigate = useNavigate();
  const { user, updateUserState } = useAuth();
  const [mode, setMode] = useState("join"); // 'join' or 'create'
  const [status, setStatus] = useState(null);

  const [inviteCode, setInviteCode] = useState("");
  const [workspaceName, setWorkspaceName] = useState("");

  useEffect(() => {
    if (!status) return;
    const t = setTimeout(() => setStatus(null), 4000);
    return () => clearTimeout(t);
  }, [status]);

  const handleJoin = async (e) => {
    e.preventDefault();
    if (!inviteCode.trim()) return setStatus({ type: "error", text: "Invite code is required" });

    try {
      const response = await axiosInstance.post("/api/workspace/join", { inviteCode: inviteCode.trim() });
      setStatus({ type: "success", text: "Joined workspace successfully!" });

      // Fetch updated user profile (now has workspaceId)
      const userRes = await axiosInstance.get("/api/users/me");
      updateUserState(userRes.data);

      setTimeout(() => navigate("/dashboard"), 800);
    } catch (error) {
      setStatus({
        type: "error",
        text: error.response?.data?.error || "Invalid invite code. Please check and try again.",
      });
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!workspaceName.trim()) return setStatus({ type: "error", text: "Workspace name is required" });

    try {
      await axiosInstance.post("/api/workspace/create", { name: workspaceName.trim() });
      setStatus({ type: "success", text: "Workspace created successfully!" });

      // Fetch updated user profile (now has workspaceId)
      const userRes = await axiosInstance.get("/api/users/me");
      updateUserState(userRes.data);

      setTimeout(() => navigate("/dashboard"), 800);
    } catch (error) {
      setStatus({
        type: "error",
        text: error.response?.data?.error || "Failed to create workspace",
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#090a0f] text-white grid grid-cols-1 lg:grid-cols-2 relative overflow-hidden font-sans">
      {/* Left Column */}
      <div className="flex flex-col justify-between p-8 sm:p-12 lg:p-20 w-full min-h-screen relative z-10 max-w-xl mx-auto lg:max-w-none lg:mx-0">
        
        {/* LOGO */}
        <div className="flex items-center gap-3 select-none">
          <div className="h-8 w-[3px] bg-blue-600 rounded-full"></div>
          <h1 className="text-xl font-bold tracking-tight text-white">
            DevCollab<span className="text-blue-600">.</span>
          </h1>
        </div>

        {/* CONTENT */}
        <div className="my-auto py-12 w-full lg:max-w-md">
          <h2 className="text-4xl font-extrabold tracking-tight mb-2 text-white">Your Workspace</h2>
          <p className="text-slate-500 text-sm mb-8">
            You are not in a workspace yet. Create a new one or join an existing workspace.
          </p>

          {/* STATUS */}
          {status && (
            <div
              className={`w-full mb-6 p-4 rounded-xl text-sm border flex items-center gap-3 transition-all duration-300 ${
                status.type === "success"
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.1)]"
                  : "bg-red-500/10 border-red-500/30 text-red-300 shadow-[0_0_20px_rgba(239,68,68,0.1)]"
              }`}
            >
              <div className={`w-2 h-2 rounded-full ${status.type === 'success' ? 'bg-emerald-400 animate-ping' : 'bg-red-400 animate-ping'}`}></div>
              <span className="font-medium">{status.text}</span>
            </div>
          )}

          {/* TOGGLE */}
          <div className="flex bg-[#0e1017] p-1 rounded-xl mb-8 border border-white/[0.08]">
            <button
              onClick={() => setMode("join")}
              className={`flex-1 py-2 text-xs font-bold uppercase tracking-widest rounded-lg transition-all duration-200 ${
                mode === "join" ? "bg-blue-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
              }`}
            >
              Join Workspace
            </button>
            <button
              onClick={() => setMode("create")}
              className={`flex-1 py-2 text-xs font-bold uppercase tracking-widest rounded-lg transition-all duration-200 ${
                mode === "create" ? "bg-blue-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
              }`}
            >
              Create New
            </button>
          </div>

          {/* JOIN FORM */}
          {mode === "join" && (
            <form onSubmit={handleJoin} className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <div>
                <label className="block text-xs font-bold tracking-wider text-slate-400 mb-2 uppercase">
                  Invite Code
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
                    <LinkIcon className="h-4 w-4" />
                  </div>
                  <input
                    type="text"
                    placeholder="Enter 6-character code"
                    value={inviteCode}
                    onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
                    className="w-full pl-11 pr-4 py-3.5 rounded-lg bg-[#0e1017] border border-white/[0.08] text-white placeholder-slate-700 outline-none transition-all duration-200 focus:border-blue-600 focus:ring-1 focus:ring-blue-600/50 hover:border-white/[0.18]"
                  />
                </div>
              </div>
              <button className="w-full py-3.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-widest shadow-lg shadow-blue-600/10 active:scale-[0.98] transition-all duration-200">
                Join Now
              </button>
            </form>
          )}

          {/* CREATE FORM */}
          {mode === "create" && (
            <form onSubmit={handleCreate} className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <div>
                <label className="block text-xs font-bold tracking-wider text-slate-400 mb-2 uppercase">
                  Workspace Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
                    <Plus className="h-4 w-4" />
                  </div>
                  <input
                    type="text"
                    placeholder="e.g. Engineering Team"
                    value={workspaceName}
                    onChange={(e) => setWorkspaceName(e.target.value)}
                    className="w-full pl-11 pr-4 py-3.5 rounded-lg bg-[#0e1017] border border-white/[0.08] text-white placeholder-slate-700 outline-none transition-all duration-200 focus:border-blue-600 focus:ring-1 focus:ring-blue-600/50 hover:border-white/[0.18]"
                  />
                </div>
              </div>
              <button className="w-full py-3.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-widest shadow-lg shadow-blue-600/10 active:scale-[0.98] transition-all duration-200">
                Create Workspace
              </button>
            </form>
          )}

        </div>
        
        {/* FOOTER */}
        <div className="text-xs text-slate-500 select-none">
          <p>Logged in as <span className="text-white font-medium">{user?.email}</span></p>
        </div>
      </div>

      {/* Right Column */}
      <div className="hidden lg:block relative w-full h-full min-h-screen overflow-hidden">
        <img
          src={LandingPageImg}
          alt="DevCollab workspace"
          className="absolute inset-0 w-full h-full object-cover filter brightness-[0.7] contrast-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="absolute inset-0 flex flex-col justify-center p-24 z-10">
          <div className="max-w-md">
            <h2 className="text-3xl font-extrabold leading-tight text-white mb-6">
              Collaborate securely with your team in a private workspace.
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WorkspaceSelection;
