
import VideoJob from "../models/VideoJob.js";

export const uploadVideo = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select a video to upload.",
      });
    }

    const videoJob = await VideoJob.create({
      originalName: req.file.originalname,
      videoPath: req.file.path,
      fileSize: req.file.size,
      mimeType: req.file.mimetype,
      status: "uploaded",
      progress: 0,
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
        createdAt: videoJob.createdAt,
      },
    });
  } catch (error) {
    // Remove the uploaded file if database creation fails.
    if (req.file) {
      try {
        const fs = await import("node:fs/promises");
        await fs.unlink(req.file.path);
      } catch (cleanupError) {
        console.error(
          "Uploaded file cleanup failed:",
          cleanupError.message,
        );
      }
    }

    next(error);
  }
};
