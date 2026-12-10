import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Upload a video to the backend.
export const uploadVideo = async (file, onUploadProgress) => {
  const formData = new FormData();
  formData.append("video", file);

  const response = await api.post("/videos/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
    onUploadProgress: (progressEvent) => {
      if (!progressEvent.total || !onUploadProgress) return;

      const percentage = Math.round(
        (progressEvent.loaded * 100) / progressEvent.total,
      );

      onUploadProgress(percentage);
    },
  });

  return response.data;
};

// Start Shorts generation.
export const generateShorts = async (videoId, settings) => {
  const response = await api.post("/jobs/generate", {
    videoId,
    settings,
  });

  return response.data;
};

// Retrieve a processing job's status.
export const getJobStatus = async (jobId) => {
  const response = await api.get(`/jobs/${jobId}`);

  return response.data;
};

// Retrieve generated Shorts.
export const getGeneratedShorts = async (jobId) => {
  const response = await api.get(`/jobs/${jobId}/shorts`);

  return response.data;
};

// Check backend health.
export const checkBackendHealth = async () => {
  const response = await api.get("/health");

  return response.data;
};

export default api;
