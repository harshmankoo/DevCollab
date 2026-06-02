import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";

import { GoogleGenAI } from "@google/genai";

import { createServer } from "http";
import { Server } from "socket.io";

// ======================
// MODELS
// ======================
import Message from "./models/Message.js";
import User from "./models/User.js";
import jwt from "jsonwebtoken";

// ======================
// ROUTES
// ======================

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";

import backlogRoutes from "./routes/backlogRoutes.js";
import snippetRoutes from "./routes/snippetRoutes.js";
import fileRoutes from "./routes/fileRoutes.js";
import folderRoutes from "./routes/folderRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import workspaceRoutes from "./routes/workspaceRoutes.js";
console.log("PROFILE ROUTES:", profileRoutes);
// ======================
// ENV CONFIG
// ======================

dotenv.config();

// ======================
// EXPRESS APP
// ======================

const app = express();

// ======================
// HTTP SERVER
// ======================

const httpServer = createServer(app);

// ======================
// CLIENT ORIGIN (CORS)
// ======================
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN;
console.log("CLIENT_ORIGIN:", CLIENT_ORIGIN);

// ======================
// SOCKET.IO
// ======================

const io = new Server(httpServer, {
  cors: {
    origin: CLIENT_ORIGIN,
    methods: ["GET", "POST"],
    credentials: true,
  },
});

// ======================
// DATABASE CONNECTION
// ======================

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
  })
  .catch((err) => {
    console.log("❌ Mongo Error:", err.message);
  });

// ======================
// MIDDLEWARES
// ======================

// PARSE JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// PARSE COOKIES
app.use(cookieParser());

// CORS
app.use(cors({
  origin: CLIENT_ORIGIN,
  credentials: true,
}));

// ======================
// ROUTES
// ======================

import requireAuth from "./middleware/authMiddleware.js";
import requireWorkspace from "./middleware/requireWorkspace.js";

// AUTH ROUTES
app.use("/api/auth", authRoutes);

// USER ROUTES
app.use("/api/users", userRoutes);

// OTHER ROUTES
app.use("/api/backlog", requireAuth, requireWorkspace, backlogRoutes);

app.use("/api/snippets", requireAuth, requireWorkspace, snippetRoutes);

app.use("/api/files", requireAuth, requireWorkspace, fileRoutes);

app.use("/api/folders", requireAuth, requireWorkspace, folderRoutes);

app.use("/api/projects", requireAuth, requireWorkspace, projectRoutes);

app.use("/api/profile", profileRoutes);

app.use("/api/workspace", workspaceRoutes);

app.use(cookieParser());

// ======================
// GEMINI AI SETUP
// ======================

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// ======================
// TEST ROUTE
// ======================

app.get("/", (req, res) => {
  res.send("🚀 Server is running");
});


app.get("/api/profile-test", (req, res) => {
  res.json({
    success: true,
    message: "Profile route works",
  });
});
// ======================
// AI ROUTE
// ======================

app.post("/api/ai/test", async (req, res) => {
  try {
    console.log("🤖 AI Prompt:", req.body);
    const { prompt } = req.body;
    res.status(200).json({
      promt: prompt,
      answer: "This is a dummy response. Replace with actual AI logic.",
    });
  }
  catch (error) {
    console.log("❌ AI ERROR:", error.message);

    res.status(500).json({
      answer: "AI failed: " + error.message,
    });
  }
});
app.post("/api/ai/solve", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({
        answer: "Prompt is required",
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    res.status(200).json({
      answer: response.text,
    });

  } catch (error) {

    console.log("❌ AI ERROR:", error.message);

    res.status(500).json({
      answer: "AI failed: " + error.message,
    });

  }
});

// ======================
// GET OLD MESSAGES
// ======================

app.get("/api/messages/:user1/:user2", requireAuth, requireWorkspace, async (req, res) => {
  try {

    const { user1, user2 } = req.params;

    // ensure the requesting user is one of the participants
    const requesterId = String(req.user._id);
    if (requesterId !== String(user1) && requesterId !== String(user2)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const messages = await Message.find({
      workspaceId: req.user.workspaceId,
      $or: [
        { senderId: user1, receiverId: user2 },
        { senderId: user2, receiverId: user1 },
      ],
    }).sort({ createdAt: 1 });

    res.status(200).json(messages);

  } catch (error) {

    console.log("❌ Fetch Messages Error:", error.message);

    res.status(500).json({
      message: "Failed to fetch messages",
    });

  }
});

// ======================
// ONLINE USERS STORE (userId -> Set(socketId))
// ======================
const onlineUsers = {};

// helper: parse cookie header to object
function parseCookies(cookieHeader) {
  const res = {};
  if (!cookieHeader) return res;
  cookieHeader.split(";").forEach((c) => {
    const [k, ...v] = c.split("=");
    if (!k) return;
    res[k.trim()] = decodeURIComponent((v || []).join("=").trim());
  });
  return res;
}

// ======================
// SOCKET CONNECTION
// ======================

io.on("connection", (socket) => {
  console.log("🟢 Socket connected:", socket.id);

  // try authenticate from cookie token
  try {
    const cookies = parseCookies(socket.handshake.headers.cookie || "");
    const token = cookies.token;
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.userId = String(decoded.id);
      socket.join(socket.userId);
      onlineUsers[socket.userId] = onlineUsers[socket.userId] || new Set();
      onlineUsers[socket.userId].add(socket.id);
      console.log("✔ Authenticated socket for user:", socket.userId, "socketId:", socket.id);
      io.emit("get_online_users", Object.keys(onlineUsers));
    }
  } catch (err) {
    console.log("⚠️ Socket auth failed:", err.message);
  }

  // backward-compatible registration
  socket.on("add_user", (userId) => {
    const uid = String(userId);
    socket.userId = uid;
    socket.join(uid);
    onlineUsers[uid] = onlineUsers[uid] || new Set();
    onlineUsers[uid].add(socket.id);
    console.log("➕ add_user -> userId:", uid, "socketId:", socket.id);
    io.emit("get_online_users", Object.keys(onlineUsers));
  });

  // SEND MESSAGE
  socket.on("send_message", async (data) => {
    try {
      console.log("📩 Message Received:", data);

      const senderId = socket.userId;
      if (!senderId) {
        console.log("❌ send_message: unauthenticated socket");
        socket.emit("message_status", { delivered: false, error: "unauthenticated" });
        return;
      }

      const receiverId = String(data.receiverId);
      if (!receiverId) {
        socket.emit("message_status", { delivered: false, error: "invalid_receiver" });
        return;
      }

      const sender = await User.findById(senderId);
      const receiver = await User.findById(receiverId);
      if (!sender || !receiver) {
        socket.emit("message_status", { delivered: false, error: "user_not_found" });
        return;
      }

      if (String(sender.workspaceId) !== String(receiver.workspaceId)) {
        socket.emit("message_status", { delivered: false, error: "different_workspace" });
        return;
      }

      const savedMessage = await Message.create({
        senderId: sender._id,
        receiverId: receiver._id,
        message: data.message,
        fileName: data.fileName || "",
        fileType: data.fileType || "",
        workspaceId: sender.workspaceId,
      });

      const messageData = {
        _id: savedMessage._id,
        id: savedMessage._id,
        senderId: String(savedMessage.senderId),
        receiverId: String(savedMessage.receiverId),
        message: savedMessage.message,
        fileName: savedMessage.fileName,
        fileType: savedMessage.fileType,
        time: "Now",
        createdAt: savedMessage.createdAt,
      };

      const receivers = onlineUsers[receiverId] || new Set();
      const delivered = receivers.size > 0;
      receivers.forEach((sid) => io.to(sid).emit("receive_message", messageData));

      socket.emit("receive_message", messageData);
      socket.emit("message_status", { delivered, toSocketIds: Array.from(receivers) });

    } catch (error) {
      console.log("❌ Save Message Error:", error.message);
      socket.emit("message_status", { delivered: false, error: error.message });
    }
  });

  socket.on("disconnect", () => {
    for (const [uid, set] of Object.entries(onlineUsers)) {
      if (set.has(socket.id)) {
        set.delete(socket.id);
        if (set.size === 0) delete onlineUsers[uid];
      }
    }
    console.log("🔴 Socket disconnected:", socket.id);
    io.emit("get_online_users", Object.keys(onlineUsers));
  });
});

// ======================
// START SERVER
// ======================

const PORT = process.env.PORT || 5000;

httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});