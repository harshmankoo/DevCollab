import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

import "./index.css";

import ProjectPage from "./pages/ProjectPage";
import DashboardLayout from "./Layouts/DashBoardLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import ProfilePage from "./pages/ProfilePage";
import LandingPage from "./pages/LandingPage";
import BackLog from "./pages/BackLogPage";
import DirectMessages from "./pages/DirectMessagePage";
import SnippetsPage from "./pages/SnippetsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        {/* Public pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard pages */}
        <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/projects" element={<ProjectPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/snippets" element={<SnippetsPage />} />
          <Route path="/direct-messages" element={<DirectMessages />} />
          <Route path="/backlog" element={<BackLog />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
