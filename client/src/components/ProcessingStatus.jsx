function ProcessingStatus({
  progress = 0,
  currentStage = "Waiting for upload",
  status = "idle",
}) {
  const normalizedProgress = Math.min(Math.max(Number(progress) || 0, 0), 100);

  return (
    <div className="processing-container">
      <div className="processing-header">
        <div>
          <span className="panel-step">UPLOAD CENTER</span>

          <h2>Uploading Your Video</h2>

          <p>Your video is being transferred to the backend server.</p>
        </div>

        <div className={`processing-status-badge ${status}`}>
          <span></span>

          {status === "completed"
            ? "UPLOADED"
            : status === "error"
              ? "FAILED"
              : status === "processing"
                ? "UPLOADING"
                : "WAITING"}
        </div>
      </div>

      <div className="processing-progress-card">
        <div className="progress-top">
          <span>Upload Progress</span>

          <strong>{normalizedProgress}%</strong>
        </div>

        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={normalizedProgress}
          aria-valuemin="0"
          aria-valuemax="100"
          aria-label="Video upload progress"
        >
          <div
            className="progress-fill"
            style={{
              width: `${normalizedProgress}%`,
            }}
          ></div>
        </div>

        <div className="progress-current-stage">
          <span className="progress-stage-dot"></span>

          {currentStage}
        </div>
      </div>

      <div className="processing-stages">
        <h3>Upload Steps</h3>

        <div
          className={`processing-stage ${
            status === "completed"
              ? "stage-completed"
              : status === "processing"
                ? "stage-active"
                : ""
          }`}
        >
          <div className="stage-indicator">
            {status === "completed" ? "✓" : status === "processing" ? "•" : "1"}
          </div>

          <div className="stage-information">
            <strong>Transfer video to server</strong>

            <span>
              {status === "completed"
                ? "Completed"
                : status === "error"
                  ? "Failed"
                  : status === "processing"
                    ? "Uploading..."
                    : "Waiting"}
            </span>
          </div>

          {status === "processing" && (
            <div className="stage-loading-indicator"></div>
          )}
        </div>

        <div
          className={`processing-stage ${
            status === "completed" ? "stage-completed" : ""
          }`}
        >
          <div className="stage-indicator">
            {status === "completed" ? "✓" : "2"}
          </div>

          <div className="stage-information">
            <strong>Save video information to MongoDB</strong>

            <span>{status === "completed" ? "Completed" : "Waiting"}</span>
          </div>
        </div>
      </div>

      {status === "completed" && (
        <div className="processing-result-message success">
          <strong>✓ Video uploaded successfully!</strong>

          <p>Your video has been saved and registered in MongoDB.</p>
        </div>
      )}

      {status === "error" && (
        <div className="processing-result-message error">
          <strong>Upload failed.</strong>

          <p>Please check your connection and try again.</p>
        </div>
      )}
    </div>
  );
}

export default ProcessingStatus;
