import { useState } from "react";
import VideoUploader from "../components/VideoUploader";
import ShortsSettings from "../components/ShortsSettings";
import ProcessingStatus from "../components/ProcessingStatus";
import { uploadVideo } from "../services/api";
import "./Dashboard.css";

function Dashboard() {
  const [selectedFile, setSelectedFile] = useState(null);

  const [settings, setSettings] = useState({
    numberOfShorts: "3",
    clipDuration: "30-45",
    aspectRatio: "9:16",
    captions: true,
  });

  const [message, setMessage] = useState("");
  const [progress, setProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState("idle");
  const [videoJob, setVideoJob] = useState(null);

  const handleFileSelect = (file) => {
    if (uploadStatus === "uploading") return;

    setSelectedFile(file);
    setMessage("");
    setProgress(0);
    setUploadStatus("idle");
    setVideoJob(null);
  };

  const handleSettingsChange = (name, value) => {
    if (uploadStatus === "uploading") return;

    setSettings((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleRemoveFile = () => {
    if (uploadStatus === "uploading") return;

    setSelectedFile(null);
    setMessage("");
    setProgress(0);
    setUploadStatus("idle");
    setVideoJob(null);
  };

  /**/


const handleGenerate = async () => {
  if (!selectedFile) {
    setMessage("Please upload a video first.");
    return;
  }

  if (uploadStatus === "uploading") return;

  setMessage("");
  setProgress(0);
  setVideoJob(null);
  setUploadStatus("uploading");

  try {
    const response = await uploadVideo(
      selectedFile,
      {
        numberOfShorts: Number(settings.numberOfShorts),
        clipDuration: settings.clipDuration,
        aspectRatio: settings.aspectRatio,
        captions: settings.captions,
      },
      (percentage) => {
        setProgress(percentage);
      },
    );

    if (!response.success || !response.video?.id) {
      throw new Error(
        response.message || "Video upload failed.",
      );
    }

    setVideoJob(response.video);
    setProgress(100);
    setUploadStatus("completed");
    setMessage("Your video and generation settings were saved successfully!");
  } catch (error) {
    console.error("Video upload failed:", error);

    setUploadStatus("error");

    setMessage(
      error.response?.data?.message ||
        error.message ||
        "Something went wrong while uploading your video.",
    );
  }
};


  const handleReset = () => {
    setProgress(0);
    setUploadStatus("idle");
    setMessage("");
    setVideoJob(null);
  };

  const currentStage =
    uploadStatus === "uploading"
      ? "Uploading video to server"
      : uploadStatus === "completed"
        ? "Video uploaded successfully"
        : uploadStatus === "error"
          ? "Upload failed"
          : "Waiting for upload";

  return (
    <div className="dashboard-page">
      <div className="dashboard-heading">
        <div>
          <span className="section-eyebrow">YOUR WORKSPACE</span>

          <h1 className="page-title">Create Your Shorts</h1>

          <p className="page-description">
            Upload a long video, configure your preferences, and prepare to
            generate engaging short-form content.
          </p>
        </div>

        <div className="dashboard-status">
          <span></span>

          {uploadStatus === "uploading"
            ? "UPLOADING"
            : uploadStatus === "completed"
              ? "VIDEO UPLOADED"
              : uploadStatus === "error"
                ? "UPLOAD FAILED"
                : "WORKSPACE READY"}
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-main-column">
          {/* STEP 01: VIDEO UPLOAD */}
          <section className="dashboard-panel">
            <div className="panel-heading">
              <div>
                <span className="panel-step">STEP 01</span>

                <h2>Upload Your Video</h2>

                <p>Select the video you want to transform into Shorts.</p>
              </div>

              <div className="panel-heading-icon">↑</div>
            </div>

            <VideoUploader
              file={selectedFile}
              onFileSelect={handleFileSelect}
              onRemove={handleRemoveFile}
            />
          </section>

          {/* STEP 02: GENERATION SETTINGS */}
          <section className="dashboard-panel settings-panel">
            <div className="panel-heading">
              <div>
                <span className="panel-step">STEP 02</span>

                <h2>Generation Settings</h2>

                <p>Customize the Shorts you want to create.</p>
              </div>

              <div className="panel-heading-icon">⚙</div>
            </div>

            <ShortsSettings
              settings={settings}
              onChange={handleSettingsChange}
            />
          </section>

          {/* STEP 03: UPLOAD STATUS */}
          {uploadStatus !== "idle" && (
            <section className="dashboard-panel">
              <div className="panel-heading">
                <div>
                  <span className="panel-step">STEP 03</span>

                  <h2>Upload Status</h2>

                  <p>Track your video upload to the backend.</p>
                </div>

                <div className="panel-heading-icon">✦</div>
              </div>

              <ProcessingStatus
                progress={progress}
                currentStage={currentStage}
                status={
                  uploadStatus === "uploading" ? "processing" : uploadStatus
                }
              />

              {videoJob && (
                <div className="dashboard-message" role="status">
                  <strong>Video registered in MongoDB!</strong>
                  <p>Job ID: {videoJob.id}</p>
                  <p>File: {videoJob.originalName}</p>
                </div>
              )}

              {uploadStatus === "completed" && (
                <button
                  type="button"
                  className="generate-button dashboard-reset-button"
                  onClick={handleReset}
                >
                  Upload Another Video
                  <span className="generate-arrow">↻</span>
                </button>
              )}
            </section>
          )}

          {/* UPLOAD BUTTON */}
          <div className="dashboard-generate-area">
            {message && (
              <div className="dashboard-message" role="status">
                {message}
              </div>
            )}

            <button
              type="button"
              className="generate-button"
              onClick={handleGenerate}
              disabled={
                !selectedFile ||
                uploadStatus === "uploading" ||
                uploadStatus === "completed"
              }
            >
              <span>✦</span>

              {uploadStatus === "uploading"
                ? "Uploading Video..."
                : uploadStatus === "completed"
                  ? "Video Uploaded"
                  : uploadStatus === "error"
                    ? "Try Upload Again"
                    : "Generate Shorts"}

              <span className="generate-arrow">→</span>
            </button>

            <p className="generate-disclaimer">
              Your video will be uploaded and registered in the database. AI
              generation and video rendering will be implemented in later steps.
            </p>
          </div>
        </div>

        {/* PROJECT SUMMARY */}
        <aside className="dashboard-side-column">
          <div className="dashboard-panel summary-panel">
            <span className="panel-step">PROJECT SUMMARY</span>

            <h2>Your Video Project</h2>

            <div className="summary-item">
              <span>Video selected</span>
              <strong>{selectedFile ? "Yes" : "Not yet"}</strong>
            </div>

            <div className="summary-item">
              <span>Shorts to generate</span>
              <strong>{settings.numberOfShorts}</strong>
            </div>

            <div className="summary-item">
              <span>Clip duration</span>
              <strong>{settings.clipDuration} sec</strong>
            </div>

            <div className="summary-item">
              <span>Aspect ratio</span>
              <strong>{settings.aspectRatio}</strong>
            </div>

            <div className="summary-item">
              <span>Captions</span>
              <strong>{settings.captions ? "Enabled" : "Disabled"}</strong>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-status">
              <span
                className={
                  selectedFile && uploadStatus !== "uploading"
                    ? "status-ready"
                    : ""
                }
              ></span>

              {uploadStatus === "uploading"
                ? "Uploading your video"
                : uploadStatus === "completed"
                  ? "Video registered successfully"
                  : uploadStatus === "error"
                    ? "Upload failed"
                    : selectedFile
                      ? "Ready for upload"
                      : "Waiting for video"}
            </div>
          </div>

          <div className="dashboard-tip">
            <div className="tip-icon">✦</div>

            <h3>Creator Tip</h3>

            <p>
              Videos with clear audio and interesting moments can help AI
              identify more engaging clips.
            </p>
          </div>

          <div className="dashboard-info">
            <span className="info-icon">ⓘ</span>

            <p>Only upload videos that you own or have permission to edit.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Dashboard;
