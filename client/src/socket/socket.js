import { io } from "socket.io-client";

const BACKEND = (import.meta.env.VITE_BACKEND_URL || "http://localhost:5000").replace(/\/api\/?$/, "");

export const socket = io(BACKEND, {
  autoConnect: false,
  forceNew: true,
  withCredentials: true,
});

// Helpful debug logs
socket.on("connect", () => console.log("🟢 Socket connected:", socket.id));
socket.on("disconnect", (reason) => console.log("🔴 Socket disconnected:", reason));
socket.on("connect_error", (err) => console.log("❌ Socket connect_error:", err.message));