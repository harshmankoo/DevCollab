import { Bell, Search } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import ProfileDropDown from "./ProfileDropDown";
import { useAuth } from "../../context/AuthContext";

function Navbar() {
  const location = useLocation();
  const { user, loading } = useAuth();
  const [open, setOpen] = useState(false);
  const profileRef = useRef(null);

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

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event) => {
      const el = profileRef?.current;
      if (!el) return;

      if (!el.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open, profileRef]);

  return (
    <div className="relative z-[9999] h-16 overflow-visible bg-[#090a0f]/80 backdrop-blur-xl text-white flex items-center justify-between px-6 border-b border-white/[0.08] shadow-sm">
      {/* LEFT */}
      <div className="flex items-center select-none">
        <h1 className="text-sm font-extrabold tracking-widest text-slate-300 uppercase">
          {currentTitle}
        </h1>
      </div>

      {/* CENTER */}
      <div className="hidden md:flex items-center bg-[#0e1017] border border-white/[0.08] rounded-xl px-3.5 py-2 w-80 focus-within:border-blue-500/80 focus-within:ring-4 focus-within:ring-blue-500/10 transition-all duration-200">
        <Search size={14} className="text-slate-500" />
        <input
          type="text"
          placeholder={`Search ${currentTitle.toLowerCase()}...`}
          className="bg-transparent outline-none text-xs px-2 w-full text-slate-300 placeholder-slate-600 focus:placeholder-slate-700"
        />
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-5">
        <div className="relative cursor-pointer p-2 rounded-xl hover:bg-white/[0.04] transition duration-200">
          <Bell size={16} className="text-slate-400" />
          <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 bg-blue-500 rounded-full animate-pulse"></span>
        </div>

        <div ref={profileRef} className="relative z-[9999]">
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
              className="flex items-center gap-3 cursor-pointer hover:bg-white/[0.04] px-3.5 py-1.5 rounded-xl transition duration-200"
            >
              <span className="text-xs text-slate-300 font-bold tracking-wide hidden sm:block select-none">
                {user?.name || "DevCollab User"}
              </span>

              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user?.name || "avatar"}
                  className="h-8 w-8 rounded-full object-cover shadow-md hover:scale-105 transition border border-white/[0.12]"
                />
              ) : (
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center font-bold text-sm shadow-md hover:scale-105 transition border border-blue-500/20">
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

// (Outside-click handling is attached via useEffect inside the component)

export default Navbar;
