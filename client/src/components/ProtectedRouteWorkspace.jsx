import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRouteWorkspace = ({ children }) => {
  const token = localStorage.getItem("token");
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#090a0f] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-t-2 border-b-2 border-blue-500 animate-spin"></div>
      </div>
    );
  }

  if (!token || !user) {
    return <Navigate to="/login" />;
  }

  if (user.workspaceId) {
    return <Navigate to="/dashboard" />;
  }

  return children;
};

export default ProtectedRouteWorkspace;
