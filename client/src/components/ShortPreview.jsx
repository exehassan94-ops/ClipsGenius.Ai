
function ShortPreview({ short }) {
  return (
    <article className="short-card">
      <div className={`short-thumbnail ${short.theme}`}>
        <div className="thumbnail-top">
          <span className="thumbnail-label">CLIPSGENIUSAI</span>
          <span className="thumbnail-duration">{short.duration}</span>
        </div>

        <div className="thumbnail-content">
          <span className="thumbnail-category">{short.category}</span>
          <h3>{short.thumbnailTitle}</h3>
          <span className="thumbnail-play">▶</span>
        </div>

        <div className="thumbnail-bottom">
          <span>9:16 VERTICAL</span>
          <span>{short.captions ? "CAPTIONS ON" : "CAPTIONS OFF"}</span>
        </div>
      </div>

      <div className="short-card-content">
        <div className="short-card-heading">
          <div>
            <h3>{short.title}</h3>
            <p>{short.createdAt}</p>
          </div>
          <span className="short-status">Ready</span>
        </div>

        <div className="short-card-details">
          <span>{short.duration}</span>
          <span>9:16</span>
          <span>{short.captions ? "Captions enabled" : "No captions"}</span>
        </div>

        <button
          className="short-download-button"
          type="button"
          disabled
          title="Downloads will be enabled when backend video generation is connected."
        >
          <span>↓</span>
          Download MP4
        </button>

        <p className="download-hint">Download will be available after backend integration.</p>
      </div>
    </article>
  );
}

export default ShortPreview;
