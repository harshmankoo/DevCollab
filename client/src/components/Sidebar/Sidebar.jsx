import { useRef } from "react";
import {
  Folder,
  User,
  Code,
  MessageCircle,
  Settings,
  LogOut,
  LogsIcon,
  List,
  ListTodo,
} from "lucide-react";

import { NavLink, useLocation, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate()
  const location = useLocation();
  const fileInputRef = useRef(null);
  const isProjectPage = location.pathname === "/projects";

  const goToDashboard=()=>{

    navigate("/dashboard")
  }

  const handleNewProjectClick = () => {
    if (!isProjectPage) return;
    fileInputRef.current?.click();
  };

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

  return (
    <div className="h-screen w-60 bg-black text-white flex flex-col justify-between p-4">
      <div>
        <div className="mb-8">
          <h1
          onClick={goToDashboard} className="text-xl font-semibold text-blue-500 cursor-pointer">DevCollab</h1>

          <span className="text-sm text-gray-400">v1.0.4</span>
        </div>

        <div className="flex flex-col gap-2">
          <NavLink
            to="/projects"
            className="flex items-center gap-3 px-4 py-2 text-gray-300 rounded-lg hover:bg-white/5"
          >
            <Folder size={18} />
            <span>Projects</span>
          </NavLink>

          <NavLink
            to="/profile"
            className="flex items-center gap-3 px-4 py-2 text-gray-300 rounded-lg hover:bg-white/5"
          >
            <User size={18} />
            <span>Profile</span>
          </NavLink>

          <NavLink
            to="/snippets"
            className="flex items-center gap-3 px-4 py-2 text-gray-300 rounded-lg hover:bg-white/5"
          >
            <Code size={18} />
            <span>Snippets</span>
          </NavLink>

          <NavLink
            to="/direct-messages"
            className="flex items-center gap-3 px-4 py-2 text-gray-300 rounded-lg hover:bg-white/5"
          >
            <MessageCircle size={18} />
            <span>Direct Messages</span>
          </NavLink>

          <NavLink
            to="/backlog"
            className="flex items-center gap-3 px-4 py-2 text-gray-300 rounded-lg hover:bg-white/5"
          >
            <ListTodo size={18} />
            <span>Backlog</span>
          </NavLink>
        </div>
      </div>

      <div className="space-y-4">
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
              className="w-full py-3 bg-blue-500 rounded-lg cursor-pointer hover:bg-blue-600"
            >
              New Project
            </button>
          </>
        )}

        <button onClick={()=>{navigate("/")}} className="flex items-center w-full gap-3 pt-3 text-gray-400 border-t border-gray-700 hover:text-white">
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
