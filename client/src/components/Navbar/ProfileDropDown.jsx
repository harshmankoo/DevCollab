import {
  User,
  Settings,
  Cloud,
  LogOut,
  Moon,
  Sparkles,
  HelpCircle,
} from "lucide-react";
import { Navigate, useNavigate } from "react-router-dom";

export default function ProfileDropDown() {

  const navigate = useNavigate();
  return (
    <div className="relative z-[9999] w-72 rounded-2xl p-[1px] bg-gray-500 shadow-2xl">
      {/* Inner Card */}
      <div className="rounded-2xl bg-[#0b0f17]/95 backdrop-blur-xl border border-white/10 text-white overflow-hidden">
        {/* User Info */}
        <div className="p-4 text-center border-b border-white/10 flex flex-row  justify-center items-center">
          <div className="w-16 h-16 mx-auto rounded-xl ">
            <div className="w-full h-full rounded-xl bg-black flex items-center justify-center text-white font-bold text-lg">
              H
            </div>
          </div>
          <div>
            <h2 className="mt-3 text-sm font-semibold">Harshdeep Singh</h2>
            <p className="text-[11px] tracking-widest text-gray-400">
              SENIOR BACKEND DEVELOPER
            </p>
          </div>
        </div>

        {/* Menu */}
        <div className="p-3 space-y-1">
          <button onClick={()=>{navigate("/profile")}} className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm text-gray-300 hover:bg-white/10 transition">
            <User size={16} />
            Manage Profile
          </button>

          <button className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm text-gray-300 hover:bg-white/10 transition">
            <Sparkles size={16} />
            Account Settings
          </button>

          <button className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm text-gray-300 hover:bg-white/10 transition">
            <HelpCircle size={16} />
            Help and Support
          </button>

          {/* Dark Mode Toggle */}
          <div className="flex items-center justify-between px-3 py-3 rounded-xl bg-white/5 border border-white/10 mt-2">
            <div className="flex items-center gap-3 text-sm text-gray-300">
              <Moon size={16} />
              Dark Mode
            </div>

            {/* Toggle UI */}
            <div className="w-10 h-5 bg-blue-500 rounded-full flex items-center p-1 cursor-pointer">
              <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
            </div>
          </div>
        </div>

        {/* Logout */}
        <div className="p-3 border-t border-white/10">
          <button onClick={()=>{navigate("/")}} className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm text-red-400 hover:bg-red-500/10 transition">
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
