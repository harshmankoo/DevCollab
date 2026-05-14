import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Sidebar from "../components/Sidebar/Sidebar";


export default function DashboardLayout() {
    return (
        <>
            <div className="h-screen overflow-hidden bg-[#0b0f17]">
                
                <div className="fixed left-0 top-0 h-screen w-60 z-20">
                    <Sidebar />
                </div>

                <div className="fixed top-0 left-60 right-0 bottom-0 z-10 overflow-visible">
                    <div className="relative z-[9999] overflow-visible">
                        <Navbar />
                    </div>


                    <main className="relative z-0 mt-16 h-[calc(100vh-4rem)] overflow-y-auto bg-[#0b0f17]">
                        <Outlet />
                    </main>
                </div>
            </div>
        </>
    )
}

