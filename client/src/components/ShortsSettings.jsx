
function ShortsSettings({ settings, onChange }) {
  return (
    <div className="shorts-settings">
      <div className="setting-group">
        <label htmlFor="shorts-count">Number of Shorts</label>
        <p>How many clips should AI select?</p>

        <div className="setting-options">
          {["2", "3", "4"].map((number) => (
            <button
              type="button"
              key={number}
              className={`setting-option ${
                settings.numberOfShorts === number ? "selected" : ""
              }`}
              onClick={() => onChange("numberOfShorts", number)}
            >
              {number}
              {number === "3" && <span>POPULAR</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="setting-group">
        <label htmlFor="clip-duration">Clip Duration</label>
        <p>Choose the approximate length of each Short.</p>

        <select
          id="clip-duration"
          className="setting-select"
          value={settings.clipDuration}
          onChange={(event) =>
            onChange("clipDuration", event.target.value)
          }
        >
          <option value="15-30">15–30 seconds</option>
          <option value="30-45">30–45 seconds</option>
          <option value="45-60">45–60 seconds</option>
          <option value="60-90">60–90 seconds</option>
        </select>
      </div>

      <div className="setting-group">
        <label>Video Aspect Ratio</label>
        <p>Format optimized for vertical short-form platforms.</p>

        <div className="aspect-ratio-option">
          <div className="aspect-ratio-preview">
            <span></span>
          </div>

          <div>
            <strong>9:16 Vertical</strong>
            <span>Recommended for Shorts and Reels</span>
          </div>

          <span className="aspect-check">✓</span>
        </div>
      </div>

      <div className="setting-group captions-setting">
        <div>
          <label htmlFor="captions-toggle">Automatic Captions</label>
          <p>Generate synchronized subtitles for your clips.</p>
        </div>

        <button
          type="button"
          id="captions-toggle"
          role="switch"
          aria-checked={settings.captions}
          className={`toggle-switch ${
            settings.captions ? "toggle-active" : ""
          }`}
          onClick={() => onChange("captions", !settings.captions)}
        >
          <span></span>
        </button>
      </div>
    </div>
  );
}

export default ShortsSettings;
