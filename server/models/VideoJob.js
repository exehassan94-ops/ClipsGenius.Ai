
import mongoose from "mongoose";

// Settings selected by the user
const settingsSchema = new mongoose.Schema(
  {
    numberOfShorts: {
      type: Number,
      enum: [2, 3, 4],
      default: 3,
    },

    clipDuration: {
      type: Number,
      default: 60,
      min: 15,
      max: 180,
    },

    aspectRatio: {
      type: String,
      enum: ["9:16"],
      default: "9:16",
    },

    captions: {
      type: Boolean,
      default: true,
    },
  },
  { _id: false },
);

// Information about each generated Short
const shortSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      trim: true,
    },

    startTime: {
      type: Number,
      min: 0,
    },

    endTime: {
      type: Number,
      min: 0,
    },

    duration: {
      type: Number,
      min: 0,
    },

    outputPath: {
      type: String,
    },

    thumbnailPath: {
      type: String,
    },
  },
  { _id: true },
);

// Main video processing job
const videoJobSchema = new mongoose.Schema(
  {
    originalName: {
      type: String,
      required: true,
      trim: true,
    },

    videoPath: {
      type: String,
      required: true,
    },

    fileSize: {
      type: Number,
      min: 0,
    },

    mimeType: {
      type: String,
      default: "video/mp4",
    },

    duration: {
      type: Number,
      min: 0,
    },

    status: {
      type: String,
      enum: [
        "uploaded",
        "queued",
        "processing",
        "completed",
        "failed",
      ],
      default: "uploaded",
    },

    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    settings: {
      type: settingsSchema,
      default: () => ({}),
    },

    shorts: {
      type: [shortSchema],
      default: [],
    },

    errorMessage: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

// Useful indexes for finding jobs
videoJobSchema.index({ status: 1 });
videoJobSchema.index({ createdAt: -1 });

const VideoJob = mongoose.model("VideoJob", videoJobSchema);

export default VideoJob;
