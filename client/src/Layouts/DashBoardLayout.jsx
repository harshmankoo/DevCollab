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

                <div className="fixed top-0 left-60 right-0 h-16 z-10">
                    <div >
                        <Navbar />
                    </div>


                    <main className=" h-screen overflow-y-auto bg-[#0b0f17">
                        <Outlet />
                    </main>
                </div>
            </div>
        </>
    )
}

