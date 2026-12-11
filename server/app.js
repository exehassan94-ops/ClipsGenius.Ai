import dns from "node:dns";
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";
import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";
import videoRoutes from "./routes/videoRoutes.js";

// Configure DNS before connecting to MongoDB.
dns.setServers(["8.8.8.8", "8.8.4.4"]);

// Load the root project's .env file.
dotenv.config({
  path: fileURLToPath(new URL("../.env", import.meta.url)),
});

const app = express();

const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";
const NODE_ENV = process.env.NODE_ENV || "development";

// CORS configuration
app.use(
  cors({
    origin: CLIENT_URL,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// Request body middleware
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "ClipsGeniusAi API is running!",
    database: "connected",
    environment: NODE_ENV,
    timestamp: new Date().toISOString(),
  });
});

// Video routes
app.use("/api/videos", videoRoutes);

// Root route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to ClipsGeniusAi Backend!",
  });
});

// Unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Centralized error handler
app.use((err, req, res, next) => {
  console.error("API Error:", err);

  if (res.headersSent) {
    return next(err);
  }

  const statusCode =
    err.code === "LIMIT_FILE_SIZE" ? 413 : err.statusCode || err.status || 500;

  res.status(statusCode).json({
    success: false,
    message:
      err.code === "LIMIT_FILE_SIZE"
        ? "Video file exceeds the 500 MB upload limit."
        : NODE_ENV === "development"
          ? err.message
          : "An unexpected server error occurred.",
    ...(NODE_ENV === "development" && {
      stack: err.stack,
    }),
  });
});

// Start server after database connection
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log("------------------------------------");
      console.log("       ClipsGeniusAi Backend");
      console.log("------------------------------------");
      console.log(`Environment: ${NODE_ENV}`);
      console.log(`Server: http://localhost:${PORT}`);
      console.log(`Health: http://localhost:${PORT}/api/health`);
      console.log(`Upload: http://localhost:${PORT}/api/videos/upload`);
      console.log("------------------------------------");
    });
  } catch (error) {
    console.error("Unable to start ClipsGeniusAi backend.");
    process.exit(1);
  }
};

startServer();
