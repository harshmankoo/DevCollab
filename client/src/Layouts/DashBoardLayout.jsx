
import Navbar from "../components/Navbar/Navbar";
import Sidebar from "../components/Sidebar/Sidebar";


export default function DashboardLayout() {
    return (
        <>
            <div>
                <Sidebar />

            </div>
            
            <div>
                <Navbar />
            </div>
        </>
    )
}