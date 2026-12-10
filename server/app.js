import "dotenv/config";
import express from "express";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  }),
);

app.use(express.json());

/**
 * Health check
 */
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "AI Shorts Generator API is running!",
    timestamp: new Date().toISOString(),
  });
});

/**
 * root route
 */
app.get("/", (req, res) => {
  res.send("Welcome to AI Shorts Generator Backend!");
});

/**
 * start the server
 */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});