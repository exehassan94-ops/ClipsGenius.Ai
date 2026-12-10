import { Link } from "react-router-dom";
import "./Home.css";

const features = [
  {
    number: "01",
    icon: "✦",
    title: "AI-Powered Clip Selection",
    description:
      "AI analyzes your video and identifies engaging moments that have the potential to become great Shorts.",
  },
  {
    number: "02",
    icon: "◉",
    title: "Automatic Captions",
    description:
      "Generate synchronized subtitles for your clips so viewers can follow along without sound.",
  },
  {
    number: "03",
    icon: "▣",
    title: "Vertical Video Conversion",
    description:
      "Transform your selected moments into vertical 9:16 videos ready for YouTube Shorts, Instagram Reels, and TikTok.",
  },
];

const steps = [
  {
    number: "01",
    title: "Upload Your Video",
    description: "Choose a video from your device to get started.",
  },
  {
    number: "02",
    title: "Let AI Find the Best Moments",
    description: "Our AI analyzes your video and selects engaging clips.",
  },
  {
    number: "03",
    title: "Preview and Download",
    description: "Review your generated Shorts and download your favorites.",
  },
];

function Home() {
  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="hero-content">
          <div className="hero-tag">
            <span className="hero-tag-dot"></span>
            AI-POWERED VIDEO CREATION
          </div>

          <h1>
            Turn Long Videos Into
            <span className="hero-highlight"> Viral Shorts.</span>
          </h1>

          <p className="hero-description">
            Stop spending hours editing videos. Let AI discover the best
            moments, create engaging short clips, and prepare them for your
            favorite social media platforms.
          </p>

          <div className="hero-actions">
            <Link to="/dashboard" className="home-primary-button">
              Start Creating <span>→</span>
            </Link>

            <a href="#how-it-works" className="home-secondary-button">
              See How It Works
            </a>
          </div>

          <div className="hero-note">
            <span>✦</span> Your videos. Your best moments. Automatically.
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow"></div>

          <div className="video-window">
            <div className="video-window-header">
              <div className="window-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <span className="window-label">CLIPSGENIUS AI</span>
            </div>

            <div className="video-preview-area">
              <div className="video-preview-icon">▶</div>
              <span className="preview-label">YOUR VIDEO</span>
              <div className="video-duration">12:48</div>
            </div>

            <div className="processing-label">
              <span className="processing-dot"></span>
              AI ANALYSIS COMPLETE
            </div>

            <div className="generated-clips">
              <div className="clips-heading">
                <span>GENERATED SHORTS</span>
                <span className="clips-count">03 CLIPS</span>
              </div>

              <div className="clip-list">
                <div className="clip-item">
                  <div className="clip-thumbnail clip-one">▶</div>
                  <div className="clip-info">
                    <strong>Best Moment #01</strong>
                    <span>00:32 – 01:08</span>
                  </div>
                  <span className="clip-ready">✓</span>
                </div>

                <div className="clip-item">
                  <div className="clip-thumbnail clip-two">▶</div>
                  <div className="clip-info">
                    <strong>Best Moment #02</strong>
                    <span>04:15 – 04:52</span>
                  </div>
                  <span className="clip-ready">✓</span>
                </div>

                <div className="clip-item">
                  <div className="clip-thumbnail clip-three">▶</div>
                  <div className="clip-info">
                    <strong>Best Moment #03</strong>
                    <span>08:21 – 08:58</span>
                  </div>
                  <span className="clip-ready">✓</span>
                </div>
              </div>
            </div>
          </div>

          <div className="floating-badge">
            <span>✦</span>
            AI MAGIC
          </div>
        </div>
      </section>

      <section className="home-features">
        <div className="section-heading">
          <span className="section-eyebrow">WHY CLIPSGENIUS AI</span>
          <h2>
            Everything You Need to
            <span> Create Shorts</span>
          </h2>
          <p>
            From long-form content to ready-to-share vertical videos, simplify
            your entire editing workflow.
          </p>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.number}>
              <div className="feature-card-top">
                <div className="feature-icon">{feature.icon}</div>
                <span className="feature-number">{feature.number}</span>
              </div>

              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <div className="feature-card-line"></div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-workflow" id="how-it-works">
        <div className="section-heading">
          <span className="section-eyebrow">SIMPLE WORKFLOW</span>
          <h2>
            Three Steps.
            <span> Countless Possibilities.</span>
          </h2>
          <p>Creating short-form content doesn't need to be complicated.</p>
        </div>

        <div className="workflow-grid">
          {steps.map((step, index) => (
            <article className="workflow-step" key={step.number}>
              <div className="workflow-number">{step.number}</div>
              <div className="workflow-connector">
                {index !== steps.length - 1 && <span></span>}
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-cta">
        <div className="cta-content">
          <span className="section-eyebrow">YOUR NEXT VIDEO STARTS HERE</span>
          <h2>
            Ready to Create
            <span> Something Amazing?</span>
          </h2>
          <p>
            Turn your long-form content into engaging short videos with
            ClipsGeniusAi.
          </p>
          <Link to="/dashboard" className="home-primary-button">
            Get Started Now <span>→</span>
          </Link>
        </div>
      </section>

      <footer className="home-footer">
        <div className="footer-brand">
          <span className="footer-brand-icon">✦</span>
          ClipsGeniusAi
        </div>
        <p>Turn long videos into powerful short-form content.</p>
        <span className="footer-copyright">
          © {new Date().getFullYear()} ClipsGeniusAi
        </span>
      </footer>
    </div>
  );
}

export default Home;
