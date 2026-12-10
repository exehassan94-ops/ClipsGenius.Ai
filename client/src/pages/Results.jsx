import { useState } from "react";
import ShortPreview from "../components/ShortPreview";
import "./Results.css";

const sampleShorts = [
  {
    id: 1,
    title: "The Power of Consistency",
    thumbnailTitle: "SUCCESS STARTS WITH ONE STEP",
    category: "MOTIVATION",
    duration: "00:42",
    captions: true,
    createdAt: "Sample result",
    theme: "thumbnail-gold",
  },
  {
    id: 2,
    title: "Think Before You Speak",
    thumbnailTitle: "YOUR WORDS HAVE POWER",
    category: "LIFESTYLE",
    duration: "00:35",
    captions: true,
    createdAt: "Sample result",
    theme: "thumbnail-dark",
  },
  {
    id: 3,
    title: "A Different Way to Learn",
    thumbnailTitle: "LEARN SOMETHING NEW",
    category: "EDUCATION",
    duration: "00:58",
    captions: false,
    createdAt: "Sample result",
    theme: "thumbnail-light",
  },
];

function Results() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredShorts = sampleShorts.filter((short) => {
    const matchesSearch = short.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesFilter =
      filter === "all" ||
      (filter === "captions" && short.captions) ||
      (filter === "no-captions" && !short.captions);

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="results-page">
      <section className="results-header">
        <div>
          <span className="results-eyebrow">YOUR CONTENT LIBRARY</span>
          <h1>
            My Shorts<span>.</span>
          </h1>
          <p>
            View and manage the short-form videos created from your long videos.
          </p>
        </div>

        <a href="/dashboard" className="results-create-button">
          <span>＋</span>
          Create New Shorts
        </a>
      </section>

      <section className="results-stats">
        <div className="result-stat-card">
          <span className="result-stat-icon">▣</span>
          <div>
            <strong>{sampleShorts.length}</strong>
            <span>Total Shorts</span>
          </div>
        </div>

        <div className="result-stat-card">
          <span className="result-stat-icon">✓</span>
          <div>
            <strong>{sampleShorts.length}</strong>
            <span>Ready</span>
          </div>
        </div>

        <div className="result-stat-card">
          <span className="result-stat-icon">CC</span>
          <div>
            <strong>
              {sampleShorts.filter((short) => short.captions).length}
            </strong>
            <span>With Captions</span>
          </div>
        </div>
      </section>

      <section className="results-library">
        <div className="results-library-header">
          <div>
            <h2>Generated Shorts</h2>
            <p>
              {filteredShorts.length}{" "}
              {filteredShorts.length === 1 ? "result" : "results"} found
            </p>
          </div>

          <div className="results-controls">
            <div className="results-search">
              <span>⌕</span>
              <input
                type="search"
                placeholder="Search your Shorts..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </div>

            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              aria-label="Filter Shorts"
            >
              <option value="all">All Shorts</option>
              <option value="captions">With Captions</option>
              <option value="no-captions">Without Captions</option>
            </select>
          </div>
        </div>

        {filteredShorts.length > 0 ? (
          <div className="shorts-grid">
            {filteredShorts.map((short) => (
              <ShortPreview key={short.id} short={short} />
            ))}
          </div>
        ) : (
          <div className="results-empty">
            <span>⌕</span>
            <h3>No Shorts found</h3>
            <p>Try another search term or change your filter.</p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setFilter("all");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      <div className="results-demo-notice">
        <span>ⓘ</span>
        These are sample Shorts for layout testing. Real videos will appear here
        after backend integration.
      </div>
    </div>
  );
}

export default Results;
