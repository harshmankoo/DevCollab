import { createContext, useContext, useState, useEffect } from "react";
import axiosInstance from "../api/axios";
import { socket } from "../socket/socket";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch fresh user profile on mount if we have active user in localStorage
  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const storedUser = localStorage.getItem("user");

        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }

        // Fetch fresh profile from backend (automatically uses httpOnly token cookie)
        const res = await axiosInstance.get("/api/users/me");
        if (res.data) {
          setUser(res.data);
          localStorage.setItem("user", JSON.stringify(res.data));

          // Establish socket connection and register user for real-time events
          try {
            if (!socket.connected) socket.connect();
            socket.emit("add_user", String(res.data._id));
          } catch (err) {
            console.log("Socket register error:", err.message);
          }
        }
      } catch (err) {
        console.log("Session verification error:", err.message);
        // Clear local storage if token expired or user not found
        if (err.response?.status === 401 || err.response?.status === 404) {
          setUser(null);
          localStorage.removeItem("user");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCurrentUser();
  }, []);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));

    // connect socket and register
    try {
      if (!socket.connected) socket.connect();
      socket.emit("add_user", String(userData._id));
    } catch (err) {
      console.log("Socket register error:", err.message);
    }
  };

  const logout = async () => {
    try {
      await axiosInstance.post("/api/auth/logout");
    } catch (err) {
      console.log("Backend logout error:", err.message);
    } finally {
      setUser(null);
      localStorage.removeItem("user");
      try {
        socket.emit("remove_user");
        socket.disconnect();
      } catch (err) {
        /* ignore */
      }
    }
  };

  const updateUserState = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        updateUserState,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  return context;
}
