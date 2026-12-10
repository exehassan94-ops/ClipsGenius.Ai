
import { useEffect, useRef, useState } from "react";

function formatFileSize(bytes) {
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function VideoUploader({ file, onFileSelect, onRemove }) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    if (!file) {
      setPreviewUrl("");
      return;
    }

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  const validateFile = (selectedFile) => {
    if (!selectedFile) return;

    const isMp4 =
      selectedFile.type === "video/mp4" ||
      selectedFile.name.toLowerCase().endsWith(".mp4");

    if (!isMp4) {
      setError("Please select an MP4 video file.");
      return;
    }

    if (selectedFile.size === 0) {
      setError("This video file appears to be empty.");
      return;
    }

    setError("");
    onFileSelect(selectedFile);
  };

  const handleInputChange = (event) => {
    validateFile(event.target.files?.[0]);
    event.target.value = "";
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    validateFile(event.dataTransfer.files?.[0]);
  };

  const handleRemove = () => {
    setError("");
    onRemove();
  };

  return (
    <div className="video-uploader">
      {!file ? (
        <div
          className={`upload-dropzone ${isDragging ? "dragging" : ""}`}
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".mp4,video/mp4"
            className="upload-input"
            onChange={handleInputChange}
          />

          <div className="upload-icon">
            <span>↑</span>
          </div>

          <h3>Drop your video here</h3>
          <p>or browse files from your device</p>

          <button
            type="button"
            className="browse-button"
            onClick={() => inputRef.current?.click()}
          >
            Browse Videos
          </button>

          <div className="upload-format">
            <span>MP4</span>
            <span>Video files only</span>
          </div>
        </div>
      ) : (
        <div className="selected-video">
          <div className="selected-video-preview">
            {previewUrl && (
              <video src={previewUrl} controls preload="metadata" />
            )}
          </div>

          <div className="selected-video-details">
            <div className="selected-video-icon">▶</div>

            <div className="selected-video-info">
              <strong>{file.name}</strong>
              <span>{formatFileSize(file.size)}</span>
            </div>

            <button
              type="button"
              className="remove-video-button"
              onClick={handleRemove}
              aria-label="Remove selected video"
            >
              ×
            </button>
          </div>

          <div className="file-selected-status">
            <span>✓</span> Video selected successfully
          </div>
        </div>
      )}

      {error && (
        <div className="upload-error" role="alert">
          {error}
        </div>
      )}
    </div>
  );
}

export default VideoUploader;
