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
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";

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

    const messages = await Message.find({
      workspaceId: req.user.workspaceId,
      $or: [
        {
          senderId: user1,
          receiverId: user2,
        },
        {
          senderId: user2,
          receiverId: user1,
        },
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
// ONLINE USERS STORE
// ======================

const onlineUsers = {};

// ======================
// SOCKET CONNECTION
// ======================

io.on("connection", (socket) => {

  console.log("🟢 User Connected:", socket.id);

  // ADD USER
  socket.on("add_user", (userId) => {

    onlineUsers[userId] = socket.id;

    console.log("👥 Online Users:", onlineUsers);

    io.emit("get_online_users", Object.keys(onlineUsers));
  });

  // SEND MESSAGE
  socket.on("send_message", async (data) => {
    try {

      console.log("📩 Message Received:", data);

      const sender = await User.findById(data.senderId);
      const savedMessage = await Message.create({
        senderId: data.senderId,
        receiverId: data.receiverId,
        message: data.message,
        fileName: data.fileName || "",
        fileType: data.fileType || "",
        workspaceId: sender.workspaceId,
      });

      const messageData = {
        _id: savedMessage._id,
        id: savedMessage._id,
        senderId: savedMessage.senderId,
        receiverId: savedMessage.receiverId,
        message: savedMessage.message,
        fileName: savedMessage.fileName,
        fileType: savedMessage.fileType,
        time: "Now",
        createdAt: savedMessage.createdAt,
      };

      // RECEIVER SOCKET
      const receiverSocketId =
        onlineUsers[data.receiverId];

      // SEND TO RECEIVER
      if (receiverSocketId) {
        io.to(receiverSocketId).emit(
          "receive_message",
          messageData
        );
      }

      // SEND BACK TO SENDER
      socket.emit("receive_message", messageData);

    } catch (error) {

      console.log("❌ Save Message Error:", error.message);

    }
  });

  // DISCONNECT
  socket.on("disconnect", () => {

    for (let userId in onlineUsers) {

      if (onlineUsers[userId] === socket.id) {
        delete onlineUsers[userId];
      }
    }

    console.log("🔴 User Disconnected:", socket.id);

    io.emit(
      "get_online_users",
      Object.keys(onlineUsers)
    );
  });
});

// ======================
// START SERVER
// ======================

const PORT = process.env.PORT || 5000;

httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});