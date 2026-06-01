import {
  User,
  Settings,
  LogOut,
  Moon,
  Sparkles,
  HelpCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function ProfileDropDown({ closeMenu }) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    if (closeMenu) closeMenu();
    await logout();
    navigate("/");
  };

  const handleNavigate = (path) => {
    if (closeMenu) closeMenu();
    navigate(path);
  };

  const firstLetter = (user?.name || "U").trim().charAt(0).toUpperCase();
  const role = user?.role || "Developer";

  // Dynamic role badges
  const getRoleBadgeStyle = (userRole) => {
    const formattedRole = userRole.toLowerCase();
    if (formattedRole.includes("admin")) {
      return "bg-red-500/10 text-red-400 border border-red-500/30";
    } else if (formattedRole.includes("moderator") || formattedRole.includes("lead")) {
      return "bg-amber-500/10 text-amber-400 border border-amber-500/30";
    } else if (formattedRole.includes("senior") || formattedRole.includes("architect")) {
      return "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30";
    }
    // Default emerald developer badge
    return "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30";
  };

  return (
    <div className="relative z-[9999] w-72 rounded-2xl p-[1px] bg-gradient-to-br from-blue-500/30 to-purple-500/30 shadow-2xl">
      {/* Inner Card */}
      <div className="rounded-2xl bg-[#0b0f17]/95 backdrop-blur-xl border border-white/10 text-white overflow-hidden shadow-2xl">
        {/* User Info Header */}
        <div className="p-5 border-b border-white/5 flex flex-col items-center justify-center text-center bg-white/5">
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt={user?.name || "avatar"}
              className="w-16 h-16 rounded-2xl object-cover shadow-lg border border-white/15 hover:scale-105 transition"
            />
          ) : (
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg border border-blue-400/20">
              {firstLetter}
            </div>
          )}

          <h2 className="mt-3 text-sm font-semibold text-gray-100 tracking-wide">
            {user?.name || "DevCollab User"}
          </h2>

          <p className="text-[11px] tracking-wide text-gray-400 mt-1 uppercase truncate max-w-[240px]">
            {user?.email}
          </p>

          <span className={`mt-2.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase ${getRoleBadgeStyle(role)}`}>
            {role}
          </span>
        </div>

        {/* Menu Options */}
        <div className="p-3 space-y-1">
          <button
            onClick={() => handleNavigate("/profile")}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-300 hover:bg-white/5 hover:text-white transition duration-150"
          >
            <User size={16} className="text-gray-400" />
            Manage Profile
          </button>

          <button
            onClick={() => handleNavigate("/profile")}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-300 hover:bg-white/5 hover:text-white transition duration-150"
          >
            <Settings size={16} className="text-gray-400" />
            Account Settings
          </button>

          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-300 hover:bg-white/5 hover:text-white transition duration-150">
            <HelpCircle size={16} className="text-gray-400" />
            Help & Support
          </button>

          {/* Dark Mode UI Toggle */}
          <div className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-white/5 border border-white/5 mt-2">
            <div className="flex items-center gap-3 text-sm text-gray-300">
              <Moon size={16} className="text-gray-400" />
              Dark Mode
            </div>

            <div className="w-10 h-5 bg-blue-500 rounded-full flex items-center p-1 cursor-pointer">
              <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
            </div>
          </div>
        </div>

        {/* Logout Section */}
        <div className="p-3 border-t border-white/5 bg-black/40">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 transition duration-150 font-medium"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
