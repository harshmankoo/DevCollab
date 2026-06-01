import { Bell, Search } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import ProfileDropDown from "./ProfileDropDown";
import { useAuth } from "../../context/AuthContext";

function Navbar() {
  const location = useLocation();
  const { user, loading } = useAuth();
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
  const firstLetter = (user?.name || "U").trim().charAt(0).toUpperCase();

  return (
    <div className="relative z-[9999] h-16 overflow-visible bg-black backdrop-blur-lg text-white flex items-center justify-between px-6 border-b border-white/10 shadow-sm">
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
          {loading ? (
            /* LOADING SKELETON */
            <div className="flex items-center gap-3 animate-pulse px-3 py-1.5">
              <div className="h-4 w-28 bg-white/10 rounded hidden sm:block"></div>
              <div className="h-8 w-8 rounded-full bg-white/10"></div>
            </div>
          ) : (
            /* USER AVATAR & NAME */
            <div
              onClick={toggleMenu}
              className="flex items-center gap-3 cursor-pointer hover:bg-white/5 px-3 py-1.5 rounded-xl transition duration-200"
            >
              <span className="text-sm text-gray-300 font-medium tracking-wide hidden sm:block">
                {user?.name || "DevCollab User"}
              </span>

              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user?.name || "avatar"}
                  className="h-8 w-8 rounded-full object-cover shadow-md hover:scale-105 transition border border-white/10"
                />
              ) : (
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center font-bold text-sm shadow-md hover:scale-105 transition border border-blue-400/20">
                  {firstLetter}
                </div>
              )}
            </div>
          )}

          {open && !loading && (
            <div className="absolute right-0 top-full mt-2 z-[9999]">
              <ProfileDropDown closeMenu={() => setOpen(false)} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
