import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

import { createServer } from "http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import Message from "./models/Message.js";
import authRoutes from "./routes/authRoutes.js";
import backlogRoutes from "./routes/backlogRoutes.js";
import snippetRoutes from "./routes/snippetRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";


dotenv.config();

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("Mongo Error:", err));

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/backlog", backlogRoutes);
app.use("/api/snippets", snippetRoutes);
app.use("/api", uploadRoutes);

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.post("/api/ai/solve", async (req, res) => {
  try {
    console.log("POST route hit");

    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({
        answer: "Prompt is missing",
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    res.json({
      answer: response.text,
    });
  } catch (error) {
    console.log("AI ERROR:", error.message);

    res.status(500).json({
      answer: "AI failed: " + error.message,
    });
  }
});

// get old messages between two users
app.get("/api/messages/:user1/:user2", async (req, res) => {
  try {
    const { user1, user2 } = req.params;

    const messages = await Message.find({
      $or: [
        { senderId: Number(user1), receiverId: Number(user2) },
        { senderId: Number(user2), receiverId: Number(user1) },
      ],
    }).sort({ createdAt: 1 });

    res.json(messages);
  } catch (error) {
    console.log("Fetch messages error:", error.message);

    res.status(500).json({
      message: "Failed to fetch messages",
    });
  }
});

const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

// userId -> socketId
const onlineUsers = {};

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("add_user", (userId) => {
    onlineUsers[userId] = socket.id;

    console.log("Online users:", onlineUsers);

    io.emit("get_online_users", Object.keys(onlineUsers));
  });

  socket.on("send_message", async (data) => {
    try {
      console.log("Message received:", data);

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

      const receiverSocketId = onlineUsers[data.receiverId];

      if (receiverSocketId) {
        io.to(receiverSocketId).emit("receive_message", messageData);
      }

      socket.emit("receive_message", messageData);
    } catch (error) {
      console.log("Save message error:", error.message);
    }
  });

  socket.on("disconnect", () => {
    for (let userId in onlineUsers) {
      if (onlineUsers[userId] === socket.id) {
        delete onlineUsers[userId];
      }
    }

    console.log("User disconnected:", socket.id);
    console.log("Online users after disconnect:", onlineUsers);

    io.emit("get_online_users", Object.keys(onlineUsers));
  });
});

const PORT = process.env.PORT || 5000;

httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});