import { Bell, Search } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import ProfileDropDown from "./ProfileDropDown";

function Navbar() {
  const location = useLocation();
  
  const [open, setOpen] = useState(false);

  const pageTitles = {
    "/dashboard": "Dashboard",
    "/projects": "Projects",
    "/profile": "Profile",
    "/snippets": "Snippets",
    "/direct-messages": "Direct Messages",
    "/backlog": "Backlog",
  };

  const toggleMenu = () => {
    setOpen(!open);
  };

  const currentTitle = pageTitles[location.pathname] || "Dashboard";

  return (
    <div className="relative z-[9999] h-16 overflow-visible bg-[#0b0f17]/80 backdrop-blur-lg text-white flex items-center justify-between px-6 border-b border-white/10 shadow-sm">
      {/* LEFT */}
      <div className="flex items-center">
        <h1 className="text-lg font-semibold tracking-wide">
          {currentTitle}
        </h1>
      </div>

      {/* CENTER */}
      <div className="hidden md:flex items-center bg-white/5 border border-white/10 rounded-xl px-3 py-2 w-80 focus-within:border-blue-500 transition">
        <Search size={16} className="text-gray-400" />
        <input
          type="text"
          placeholder={`Search ${currentTitle.toLowerCase()}...`}
          className="bg-transparent outline-none text-sm px-2 w-full text-gray-300 placeholder-gray-500"
        />
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-5">
        <div className="relative cursor-pointer p-2 rounded-xl hover:bg-white/10 transition duration-200">
          <Bell size={18} className="text-gray-300" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-red-500 rounded-full"></span>
        </div>

        <div className="relative z-[9999]">
          <div
            onClick={toggleMenu}
            className="flex items-center gap-3 cursor-pointer hover:bg-white/5 px-3 py-1.5 rounded-xl transition duration-200"
          >
            <span className="text-sm text-gray-400 tracking-wide hidden sm:block">
              HARSHDEEP SINGH
            </span>

            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center font-semibold text-sm shadow-md hover:scale-105 transition">
              H
            </div>
          </div>

          {open && (
            <div className="absolute right-0 top-full mt-2 z-[9999]">
              <ProfileDropDown />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
