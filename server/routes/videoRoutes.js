
import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import { uploadVideo } from "../controllers/videoController.js";

const router = express.Router();

// Upload a video
router.post("/upload", upload.single("video"), uploadVideo);

export default router;
