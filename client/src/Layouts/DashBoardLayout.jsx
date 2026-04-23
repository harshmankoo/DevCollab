import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Sidebar from "../components/Sidebar/Sidebar";


export default function DashboardLayout() {
    return (
        <>
            <div lassName="flex h-screen overflow-hidden">
                <div className="shrink-0">
                    <Sidebar />

                </div>

                <div className="flex-1 flex flex-col h-screen">
                    <div className="shrink-0">
                        <Navbar />
                    </div>


                    <main className="flex-1 overflow-y-auto bg-[#0b0f17]">
                        <Outlet />
                    </main>
                </div>
            </div>
        </>
    )
}