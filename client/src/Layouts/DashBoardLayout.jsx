import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Sidebar from "../components/Sidebar/Sidebar";

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-[#0b0f17]">
      <aside className="fixed left-0 top-0 z-40 h-screen w-60">
        <Sidebar />
      </aside>

      <header className="fixed left-60 right-0 top-0 z-50 h-16 overflow-visible">
        <Navbar />
      </header>

      <main className="ml-60 min-h-screen overflow-y-auto bg-[#0b0f17] pt-16">
        <Outlet />
      </main>
    </div>
  );
}

