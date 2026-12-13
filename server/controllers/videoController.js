import fs from "node:fs/promises";
import VideoJob from "../models/VideoJob.js";

export const uploadVideo = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select a video to upload.",
      });
    }

    let settings = {};

    if (req.body.settings) {
      try {
        settings = JSON.parse(req.body.settings);
      } catch {
        await fs.unlink(req.file.path).catch(() => {});

        return res.status(400).json({
          success: false,
          message: "Invalid generation settings format.",
        });
      }
    }

    if (!settings || typeof settings !== "object" || Array.isArray(settings)) {
      await fs.unlink(req.file.path).catch(() => {});

      return res.status(400).json({
        success: false,
        message: "Generation settings must be a valid object.",
      });
    }

    const videoJob = await VideoJob.create({
      originalName: req.file.originalname,
      videoPath: req.file.path,
      fileSize: req.file.size,
      mimeType: req.file.mimetype,
      status: "uploaded",
      progress: 0,
      settings: {
        numberOfShorts: Number(settings.numberOfShorts),
        clipDuration: settings.clipDuration,
        aspectRatio: settings.aspectRatio,
        captions: settings.captions,
      },
    });

    res.status(201).json({
      success: true,
      message: "Video uploaded successfully!",
      video: {
        id: videoJob._id,
        originalName: videoJob.originalName,
        fileSize: videoJob.fileSize,
        mimeType: videoJob.mimeType,
        status: videoJob.status,
        settings: videoJob.settings,
        createdAt: videoJob.createdAt,
      },
    });
  } catch (error) {
    if (req.file) {
      try {
        await fs.unlink(req.file.path);
      } catch (cleanupError) {
        console.error("Uploaded file cleanup failed:", cleanupError.message);
      }
    }

    next(error);
  }
};
