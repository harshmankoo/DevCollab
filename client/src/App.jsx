import { BrowserRouter, Route, Routes } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProjectPage from "./pages/ProjectPage";
import ProfilePage from "./pages/ProfilePage";
import LandingPage from "./pages/LandingPage";
import BackLog from "./pages/BackLogPage";
import DirectMessages from "./pages/DirectMessagePage.jsx";
import SnippetsPage from "./pages/SnippetsPage";
import WorkspaceSelection from "./pages/WorkspaceSelection";

import DashboardLayout from "./Layouts/DashBoardLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import ProtectedRouteWorkspace from "./components/ProtectedRouteWorkspace";

import "./index.css";
import { ThemeProvider } from "./context/ThemeContext";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
      <Routes>

        {/* PUBLIC */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* PROTECTED WORKSPACE SELECTION */}
        <Route 
          path="/workspace-selection" 
          element={
            <ProtectedRouteWorkspace>
              <WorkspaceSelection />
            </ProtectedRouteWorkspace>
          } 
        />

        {/* PROTECTED DASHBOARD ROUTES */}
        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/projects" element={<ProjectPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/snippets" element={<SnippetsPage />} />
          <Route path="/direct-messages" element={<DirectMessages />} />
          <Route path="/backlog" element={<BackLog />} />
        </Route>

      </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;