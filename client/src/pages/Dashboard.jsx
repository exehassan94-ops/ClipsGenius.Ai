import { useState } from "react";
import VideoUploader from "../components/VideoUploader";
import ShortsSettings from "../components/ShortsSettings";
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

  const handleFileSelect = (file) => {
    setSelectedFile(file);
    setMessage("");
  };

  const handleSettingsChange = (name, value) => {
    setSettings((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleGenerate = () => {
    if (!selectedFile) {
      setMessage("Please upload a video first.");
      return;
    }

    setMessage(
      "Your video and settings are ready. AI processing will be connected in a later development phase.",
    );
  };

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
          WORKSPACE READY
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
              onRemove={() => {
                setSelectedFile(null);
                setMessage("");
              }}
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
              disabled={!selectedFile}
            >
              <span>✦</span>
              Generate Shorts
              <span className="generate-arrow">→</span>
            </button>

            <p className="generate-disclaimer">
              AI generation and video rendering will be enabled in a later
              phase.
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
              <span className={selectedFile ? "status-ready" : ""}></span>
              {selectedFile ? "Ready for configuration" : "Waiting for video"}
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
