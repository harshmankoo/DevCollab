import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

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
      return res.status(400).json({ answer: "Prompt is missing" });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    res.json({ answer: response.text });
  } catch (error) {
    console.log("AI ERROR:", error.message);

    res.status(500).json({
      answer: "AI failed: " + error.message,
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});