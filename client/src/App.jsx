import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
// import Sidebar from "./components/Sidebar/Sidebar";
import "./index.css";
// import Navbar from "./components/Navbar/Navbar";
import ProjectPage from "./pages/ProjectPage";
import DashboardLayout from "./Layouts/DashBoardLayout";
import ProfilePage from "./pages/ProfilePage";
import LandingPage from "./pages/Landing Page";
import BackLog from "./pages/BackLogPage";
import DirectMessage from "./pages/DirectMessagePage";
import ProfileDropDown from "./components/Navbar/ProfileDropDown";
import { Heading1 } from "lucide-react";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage/>} />

        
        {/* Public pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />


        {/* Dashboard pages */}
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/projects" element={<ProjectPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/snippets" element={<h1>snippet</h1>} />
          <Route path="/direct-messages" element={<DirectMessage/>} />
          <Route path="/backlog" element={<BackLog/>} />
        </Route>
      </Routes>



    </BrowserRouter>
  );
}

export default App;