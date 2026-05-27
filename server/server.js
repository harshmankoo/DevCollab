  import express from "express";
  import cors from "cors";
  import dotenv from "dotenv";
  import mongoose from "mongoose";

  import { GoogleGenAI } from "@google/genai";

  import { createServer } from "http";
  import { Server } from "socket.io";

  // Models
  import Message from "./models/Message.js";

  // Routes
  import authRoutes from "./routes/authRoutes.js";
  import backlogRoutes from "./routes/backlogRoutes.js";
  import snippetRoutes from "./routes/snippetRoutes.js";
  import fileRoutes from "./routes/fileRoutes.js";
  
  import folderRoutes from "./routes/folderRoutes.js";
  import projectRoutes from "./routes/projectRoutes.js";

  dotenv.config();

  // ======================
  // MongoDB Connection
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
  // Express App
  // ======================

  const app = express();

  // ======================
  // Middlewares
  // ======================

  app.use(
    cors({
      origin: "http://localhost:5173",
      credentials: true,
    })
  );

  app.use(express.json());

  // ======================
  // Routes
  // ======================

  app.use("/api/auth", authRoutes);

  app.use("/api/backlog", backlogRoutes);

  app.use("/api/snippets", snippetRoutes);

  


  app.use("/api/files", fileRoutes);

  app.use("/api/folders", folderRoutes);

  app.use("/api/projects", projectRoutes);

  // ======================
  // Gemini AI Setup
  // ======================

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  // ======================
  // Test Route
  // ======================

  app.get("/", (req, res) => {
    res.send("🚀 Server is running");
  });

  // ======================
  // AI Route
  // ======================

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
  // Get Old Messages
  // ======================

  app.get("/api/messages/:user1/:user2", async (req, res) => {
    try {
      const { user1, user2 } = req.params;

      const messages = await Message.find({
        $or: [
          {
            senderId: Number(user1),
            receiverId: Number(user2),
          },
          {
            senderId: Number(user2),
            receiverId: Number(user1),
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
  // HTTP Server
  // ======================

  const httpServer = createServer(app);

  // ======================
  // Socket.io
  // ======================

  const io = new Server(httpServer, {
    cors: {
      origin: "http://localhost:5173",
      methods: ["GET", "POST"],
    },
  });

  // ======================
  // Online Users Store
  // ======================

  const onlineUsers = {};

  // ======================
  // Socket Connection
  // ======================

  io.on("connection", (socket) => {
    console.log("🟢 User Connected:", socket.id);

    // Add User
    socket.on("add_user", (userId) => {
      onlineUsers[userId] = socket.id;

      console.log("👥 Online Users:", onlineUsers);

      io.emit("get_online_users", Object.keys(onlineUsers));
    });

    // Send Message
    socket.on("send_message", async (data) => {
      try {
        console.log("📩 Message Received:", data);

        const savedMessage = await Message.create({
          senderId: data.senderId,
          receiverId: data.receiverId,
          message: data.message,
          fileName: data.fileName || "",
          fileType: data.fileType || "",
        });

        const messageData = {
          id: savedMessage._id,
          senderId: savedMessage.senderId,
          receiverId: savedMessage.receiverId,
          message: savedMessage.message,
          fileName: savedMessage.fileName,
          fileType: savedMessage.fileType,
          time: "Now",
          createdAt: savedMessage.createdAt,
        };

        // Receiver Socket
        const receiverSocketId = onlineUsers[data.receiverId];

        // Send to Receiver
        if (receiverSocketId) {
          io.to(receiverSocketId).emit(
            "receive_message",
            messageData
          );
        }

        // Send Back to Sender
        socket.emit("receive_message", messageData);
      } catch (error) {
        console.log("❌ Save Message Error:", error.message);
      }
    });

    // Disconnect
    socket.on("disconnect", () => {
      for (let userId in onlineUsers) {
        if (onlineUsers[userId] === socket.id) {
          delete onlineUsers[userId];
        }
      }

      console.log("🔴 User Disconnected:", socket.id);

      io.emit("get_online_users", Object.keys(onlineUsers));
    });
  });

  // ======================
  // Start Server
  // ======================

  const PORT = process.env.PORT || 5000;

  httpServer.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });