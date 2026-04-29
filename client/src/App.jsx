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
          <Route path="/snippets" element={<h1>Snippets Page</h1>} />
          <Route path="/direct-messages" element={<h1>Direct Messages Page</h1>} />
          <Route path="/settings" element={<h1>Settings Page</h1>} />
        </Route>
      </Routes>



    </BrowserRouter>
  );
}

export default App;