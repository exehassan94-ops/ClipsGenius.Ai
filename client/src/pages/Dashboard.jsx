import { useEffect, useState } from "react";
import VideoUploader from "../components/VideoUploader";
import ShortsSettings from "../components/ShortsSettings";
import ProcessingStatus from "../components/ProcessingStatus";
import "./Dashboard.css";

function getCurrentStage(progress) {
  if (progress < 15) return "Video uploaded";
  if (progress < 30) return "Audio extraction";
  if (progress < 50) return "AI transcription";
  if (progress < 70) return "Finding best moments";
  if (progress < 90) return "Generating Shorts";
  return "Finalizing videos";
}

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
  const [processingStatus, setProcessingStatus] = useState("idle");

  useEffect(() => {
    if (processingStatus !== "processing" || progress >= 100) {
      return undefined;
    }

    const timer = setTimeout(() => {
      setProgress((previous) => Math.min(previous + 5, 100));
    }, 600);

    return () => clearTimeout(timer);
  }, [processingStatus, progress]);

  useEffect(() => {
    if (progress >= 100 && processingStatus === "processing") {
      setProcessingStatus("completed");
      setMessage("Your processing simulation has finished successfully.");
    }
  }, [progress, processingStatus]);

  const handleFileSelect = (file) => {
    if (processingStatus === "processing") return;

    setSelectedFile(file);
    setMessage("");
    setProgress(0);
    setProcessingStatus("idle");
  };

  const handleSettingsChange = (name, value) => {
    if (processingStatus === "processing") return;

    setSettings((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleRemoveFile = () => {
    if (processingStatus === "processing") return;

    setSelectedFile(null);
    setMessage("");
    setProgress(0);
    setProcessingStatus("idle");
  };

  const handleGenerate = () => {
    if (!selectedFile) {
      setMessage("Please upload a video first.");
      return;
    }

    if (processingStatus === "processing") return;

    setMessage("");
    setProgress(0);
    setProcessingStatus("processing");
  };

  const handleReset = () => {
    setProgress(0);
    setProcessingStatus("idle");
    setMessage("");
  };

  const currentStage = getCurrentStage(progress);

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
          {processingStatus === "processing"
            ? "PROCESSING"
            : processingStatus === "completed"
              ? "SIMULATION COMPLETE"
              : "WORKSPACE READY"}
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-main-column">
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

          {processingStatus !== "idle" && (
            <section className="dashboard-panel">
              <div className="panel-heading">
                <div>
                  <span className="panel-step">STEP 03</span>
                  <h2>Processing Status</h2>
                  <p>Follow the progress of your Shorts generation workflow.</p>
                </div>
                <div className="panel-heading-icon">✦</div>
              </div>

              <ProcessingStatus
                progress={progress}
                currentStage={currentStage}
                status={processingStatus}
              />

              {processingStatus === "completed" && (
                <button
                  type="button"
                  className="generate-button dashboard-reset-button"
                  onClick={handleReset}
                >
                  Create Another Simulation
                  <span className="generate-arrow">↻</span>
                </button>
              )}
            </section>
          )}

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
              disabled={!selectedFile || processingStatus === "processing"}
            >
              <span>✦</span>
              {processingStatus === "processing"
                ? "Processing..."
                : processingStatus === "completed"
                  ? "Generate Again"
                  : "Generate Shorts"}
              <span className="generate-arrow">→</span>
            </button>

            <p className="generate-disclaimer">
              This is simulated frontend progress. Real AI generation and video
              rendering will be connected to the backend later.
            </p>
          </div>
        </div>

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
                  selectedFile && processingStatus !== "processing"
                    ? "status-ready"
                    : ""
                }
              ></span>
              {processingStatus === "processing"
                ? "Processing your project"
                : processingStatus === "completed"
                  ? "Simulation completed"
                  : selectedFile
                    ? "Ready for configuration"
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
