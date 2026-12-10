
function ProcessingStatus({
  progress = 0,
  currentStage = "Waiting to start",
  status = "idle",
}) {
  const stages = [
    "Video uploaded",
    "Audio extraction",
    "AI transcription",
    "Finding best moments",
    "Generating Shorts",
    "Finalizing videos",
  ];

  const getStageIndex = () => {
    if (status === "completed") return stages.length - 1;

    if (status === "idle") return -1;

    return Math.min(
      Math.floor((progress / 100) * stages.length),
      stages.length - 1
    );
  };

  const activeStageIndex = getStageIndex();

  const normalizedProgress = Math.min(
    Math.max(Number(progress) || 0, 0),
    100
  );

  return (
    <div className="processing-container">
      <div className="processing-header">
        <div>
          <span className="panel-step">PROCESSING CENTER</span>
          <h2>Creating Your Shorts</h2>
          <p>
            Your video is moving through the generation workflow.
          </p>
        </div>

        <div className={`processing-status-badge ${status}`}>
          <span></span>
          {status === "completed"
            ? "COMPLETED"
            : status === "error"
              ? "FAILED"
              : status === "processing"
                ? "PROCESSING"
                : "WAITING"}
        </div>
      </div>

      <div className="processing-progress-card">
        <div className="progress-top">
          <span>Overall Progress</span>
          <strong>{normalizedProgress}%</strong>
        </div>

        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={normalizedProgress}
          aria-valuemin="0"
          aria-valuemax="100"
          aria-label="Video processing progress"
        >
          <div
            className="progress-fill"
            style={{ width: `${normalizedProgress}%` }}
          ></div>
        </div>

        <div className="progress-current-stage">
          <span className="progress-stage-dot"></span>
          {currentStage}
        </div>
      </div>

      <div className="processing-stages">
        <h3>Generation Steps</h3>

        {stages.map((stage, index) => {
          const isCompleted =
            status === "completed" || index < activeStageIndex;

          const isActive =
            status === "processing" && index === activeStageIndex;

          return (
            <div
              className={`processing-stage ${
                isCompleted
                  ? "stage-completed"
                  : isActive
                    ? "stage-active"
                    : ""
              }`}
              key={stage}
            >
              <div className="stage-indicator">
                {isCompleted ? "✓" : isActive ? "•" : index + 1}
              </div>

              <div className="stage-information">
                <strong>{stage}</strong>
                <span>
                  {isCompleted
                    ? "Completed"
                    : isActive
                      ? "Currently processing..."
                      : "Waiting"}
                </span>
              </div>

              {isActive && (
                <div className="stage-loading-indicator"></div>
              )}
            </div>
          );
        })}
      </div>

      {status === "completed" && (
        <div className="processing-result-message success">
          <strong>✓ Your Shorts are ready!</strong>
          <p>Your videos have finished processing.</p>
        </div>
      )}

      {status === "error" && (
        <div className="processing-result-message error">
          <strong>Something went wrong.</strong>
          <p>
            Processing could not be completed. Please try again.
          </p>
        </div>
      )}

      {status === "idle" && (
        <div className="processing-result-message">
          <strong>Waiting for a generation job</strong>
          <p>
            Start a video generation job to see its processing progress here.
          </p>
        </div>
      )}
    </div>
  );
}

export default ProcessingStatus;
