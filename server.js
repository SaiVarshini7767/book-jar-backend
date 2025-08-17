import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import Chit from "./models/Chit.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// connect to MongoDB
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });

/**
 * Routes:
 * GET    /api/chits           -> list all chits
 * POST   /api/chits           -> create chit {text, color?}
 * DELETE /api/chits/:id       -> delete chit
 */

// list all
app.get("/api/chits", async (req, res) => {
  try {
    const chits = await Chit.find().sort({ createdAt: 1 }); // oldest first so the jar stacks nicely
    res.json(chits);
  } catch (e) {
    res.status(500).json({ error: "Failed to fetch chits" });
  }
});

// create
app.post("/api/chits", async (req, res) => {
  try {
    const { text, color } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ error: "Text is required" });
    }

    // If color not provided by client, generate a pastel
    const finalColor =
      color ||
      `hsl(${Math.floor(Math.random() * 360)}, 70%, 80%)`;

    const chit = await Chit.create({ text: text.trim(), color: finalColor });
    res.status(201).json(chit);
  } catch (e) {
    res.status(500).json({ error: "Failed to create chit" });
  }
});

// delete
app.delete("/api/chits/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await Chit.findByIdAndDelete(id);
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: "Failed to delete chit" });
  }
});

app.get("/", (_req, res) => res.send("Book Jar API is healthy ✅"));

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
