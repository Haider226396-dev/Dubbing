import { useState, useRef, useCallback } from "react";
import api from "./services/api";

const LANGUAGES = [
  { code: "ur", label: "Urdu", flag: "🇵🇰" },
  { code: "ar", label: "Arabic", flag: "🇸🇦" },
  { code: "zh-CN", label: "Chinese (Mandarin)", flag: "🇨🇳" },
  { code: "es", label: "Spanish", flag: "🇪🇸" },
  { code: "fr", label: "French", flag: "🇫🇷" },
  { code: "de", label: "German", flag: "🇩🇪" },
  { code: "hi", label: "Hindi", flag: "🇮🇳" },
  { code: "ja", label: "Japanese", flag: "🇯🇵" },
  { code: "ko", label: "Korean", flag: "🇰🇷" },
  { code: "pt", label: "Portuguese", flag: "🇧🇷" },
  { code: "ru", label: "Russian", flag: "🇷🇺" },
  { code: "tr", label: "Turkish", flag: "🇹🇷" },
  { code: "it", label: "Italian", flag: "🇮🇹" },
  { code: "nl", label: "Dutch", flag: "🇳🇱" },
  { code: "pl", label: "Polish", flag: "🇵🇱" },
  { code: "fa", label: "Persian", flag: "🇮🇷" },
];

const STEPS = [
  { num: "01", title: "Upload Video", desc: "Drop any MP4, MOV, or MKV file" },
  {
    num: "02",
    title: "Pick Language",
    desc: "Choose from 50+ target languages",
  },
  {
    num: "03",
    title: "Get Dubbed",
    desc: "Download your dubbed video in minutes",
  },
];

export default function landingPage() {
  const [video, setVideo] = useState(null);
  const [language, setLanguage] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const handleFile = (file) => {
    if (!file) return;
    const valid = [
      "video/mp4",
      "video/quicktime",
      "video/x-matroska",
      "video/webm",
    ];
    if (!valid.includes(file.type)) {
      setError("Please upload an MP4, MOV, MKV, or WebM file.");
      return;
    }
    setError("");
    setVideo(file);
  };

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  }, []);

  const onDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const onDragLeave = () => setIsDragging(false);

  const handleSubmit = async () => {
    if (!video) {
      setError("Please select a video first.");
      return;
    }
    if (!language) {
      setError("Please choose a target language.");
      return;
    }
    const formData = new FormData();
    formData.append('file', video);
    formData.append("language", language);
    const response = await api.post("/upload-video", formData);
    setError("");
    setSubmitted(true);
  };

  const reset = () => {
    setVideo(null);
    setLanguage("");
    setSubmitted(false);
    setError("");
  };

  const selectedLang = LANGUAGES.find((l) => l.code === language);

  return (
    <div style={styles.root}>
      {/* Background blobs */}
      <div style={styles.blob1} />
      <div style={styles.blob2} />
      <div style={styles.blob3} />

      {/* Nav */}
      <nav style={styles.nav}>
        <div style={styles.logo}>
          <span style={styles.logoIcon}>◈</span>
          <span style={styles.logoText}>VoiceShift</span>
        </div>
        <div style={styles.navLinks}>
          <a href="#how" style={styles.navLink}>
            How it works
          </a>
          <a href="#languages" style={styles.navLink}>
            Languages
          </a>
          <button style={styles.navCta}>Try free</button>
        </div>
      </nav>

      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.badge}>
          AI-Powered · 50+ Languages · Lip-Sync Ready
        </div>
        <h1 style={styles.h1}>
          Your video,
          <br />
          <span style={styles.gradientText}>every language.</span>
        </h1>
        <p style={styles.subtitle}>
          Upload once. Dub into any language with natural voices that match the
          original tone, pace, and emotion.
        </p>

        {/* Upload Card */}
        {!submitted ? (
          <div style={styles.card}>
            {/* Drop Zone */}
            <div
              style={{
                ...styles.dropZone,
                ...(isDragging ? styles.dropZoneActive : {}),
                ...(video ? styles.dropZoneHasFile : {}),
              }}
              onDrop={onDrop}
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onClick={() => !video && fileInputRef.current.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="video/mp4,video/quicktime,video/x-matroska,video/webm"
                style={{ display: "none" }}
                onChange={(e) => handleFile(e.target.files[0])}
              />
              {video ? (
                <div style={styles.fileInfo}>
                  <div style={styles.fileIcon}>🎬</div>
                  <div>
                    <div style={styles.fileName}>{video.name}</div>
                    <div style={styles.fileSize}>
                      {(video.size / 1024 / 1024).toFixed(1)} MB
                    </div>
                  </div>
                  <button
                    style={styles.removeBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      setVideo(null);
                    }}
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <div style={styles.dropContent}>
                  <div style={styles.uploadIcon}>
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                  </div>
                  <div style={styles.dropLabel}>
                    {isDragging ? "Drop it here" : "Drop your video here"}
                  </div>
                  <div style={styles.dropSub}>
                    or click to browse · MP4, MOV, MKV, WebM
                  </div>
                </div>
              )}
            </div>

            {/* Language Selector */}
            <div style={styles.selectWrap}>
              <label style={styles.selectLabel}>Dub into</label>
              <div style={styles.selectContainer}>
                {selectedLang && (
                  <span style={styles.flagPreview}>{selectedLang.flag}</span>
                )}
                <select
                  style={{
                    ...styles.select,
                    paddingLeft: selectedLang ? "2.6rem" : "1rem",
                  }}
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                >
                  <option value="">Choose a language…</option>
                  {LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.flag} {l.label}
                    </option>
                  ))}
                </select>
                <span style={styles.selectChevron}>▾</span>
              </div>
            </div>

            {error && <div style={styles.error}>{error}</div>}

            <button style={styles.submitBtn} onClick={handleSubmit}>
              <span>Start Dubbing</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>
        ) : (
          <div style={styles.successCard}>
            <div style={styles.successIcon}>✦</div>
            <h2 style={styles.successTitle}>Dubbing Completed!</h2>
            <p style={styles.successDesc}>
              <strong>{video.name}</strong> has been dubbed into{" "}
              <strong>
                {selectedLang?.flag} {selectedLang?.label} 
              </strong> Successfully.
              <br />
              
            </p>
            <button style={styles.resetBtn} onClick={reset}>
              Dub another video
            </button>
          </div>
        )}
      </section>

      {/* How it works */}
      <section id="how" style={styles.section}>
        <div style={styles.sectionLabel}>Process</div>
        <h2 style={styles.sectionTitle}>Three steps to a dubbed video</h2>
        <div style={styles.steps}>
          {STEPS.map((s) => (
            <div key={s.num} style={styles.step}>
              <div style={styles.stepNum}>{s.num}</div>
              <div style={styles.stepTitle}>{s.title}</div>
              <div style={styles.stepDesc}>{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Language grid */}
      <section id="languages" style={styles.section}>
        <div style={styles.sectionLabel}>Coverage</div>
        <h2 style={styles.sectionTitle}>50+ languages supported</h2>
        <div style={styles.langGrid}>
          {LANGUAGES.map((l) => (
            <div key={l.code} style={styles.langChip}>
              <span>{l.flag}</span>
              <span style={styles.langName}>{l.label}</span>
            </div>
          ))}
          <div style={{ ...styles.langChip, ...styles.langChipMore }}>
            +34 more
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <span style={styles.logoText}>VoiceShift</span>
        <span style={styles.footerNote}>© 2026 · AI dubbing for everyone</span>
      </footer>
    </div>
  );
}

// ── Styles ──────────────────────────────────────────────────────────────────
const styles = {
  root: {
    minHeight: "100vh",
    minWidth: "100%",
    background: "#09090f",
    color: "#e8e8f0",
    fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
    position: "relative",
    overflowX: "hidden",
  },

  // Ambient blobs
  blob1: {
    position: "fixed",
    top: "-200px",
    left: "-200px",
    width: "600px",
    height: "600px",
    borderRadius: "50%",
    background:
      "radial-gradient(circle, rgba(99,60,255,0.18) 0%, transparent 70%)",
    pointerEvents: "none",
    zIndex: 0,
  },
  blob2: {
    position: "fixed",
    top: "30%",
    right: "-150px",
    width: "500px",
    height: "500px",
    borderRadius: "50%",
    background:
      "radial-gradient(circle, rgba(0,210,190,0.12) 0%, transparent 70%)",
    pointerEvents: "none",
    zIndex: 0,
  },
  blob3: {
    position: "fixed",
    bottom: "-100px",
    left: "30%",
    width: "400px",
    height: "400px",
    borderRadius: "50%",
    background:
      "radial-gradient(circle, rgba(255,80,120,0.08) 0%, transparent 70%)",
    pointerEvents: "none",
    zIndex: 0,
  },

  // Nav
  nav: {
    position: "relative",
    zIndex: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "1.4rem 2.5rem",
    borderBottom: "1px solid rgba(255,255,255,0.06)",
    backdropFilter: "blur(12px)",
  },
  logo: { display: "flex", alignItems: "center", gap: "0.5rem" },
  logoIcon: { color: "#7c5cfc", fontSize: "1.3rem" },
  logoText: {
    fontWeight: 700,
    fontSize: "1.1rem",
    letterSpacing: "-0.02em",
    color: "#fff",
  },
  navLinks: { display: "flex", alignItems: "center", gap: "1.8rem" },
  navLink: {
    color: "rgba(255,255,255,0.5)",
    textDecoration: "none",
    fontSize: "0.9rem",
    transition: "color 0.2s",
  },
  navCta: {
    background: "rgba(124,92,252,0.18)",
    border: "1px solid rgba(124,92,252,0.4)",
    color: "#a88fff",
    borderRadius: "8px",
    padding: "0.45rem 1.1rem",
    fontSize: "0.88rem",
    cursor: "pointer",
    fontWeight: 500,
  },

  // Hero
  hero: {
    position: "relative",
    zIndex: 5,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    padding: "5rem 1.5rem 6rem",
  },
  badge: {
    display: "inline-block",
    background: "rgba(124,92,252,0.12)",
    border: "1px solid rgba(124,92,252,0.3)",
    borderRadius: "100px",
    padding: "0.35rem 1rem",
    fontSize: "0.78rem",
    color: "#a88fff",
    letterSpacing: "0.04em",
    marginBottom: "2rem",
    fontWeight: 500,
  },
  h1: {
    fontSize: "clamp(2.8rem, 6vw, 5.2rem)",
    fontWeight: 800,
    lineHeight: 1.08,
    letterSpacing: "-0.04em",
    margin: "0 0 1.4rem",
    color: "#fff",
  },
  gradientText: {
    background: "linear-gradient(135deg, #7c5cfc 0%, #00d2be 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  },
  subtitle: {
    fontSize: "1.08rem",
    color: "rgba(255,255,255,0.5)",
    lineHeight: 1.7,
    maxWidth: "520px",
    margin: "0 auto 3rem",
  },

  // Card
  card: {
    width: "100%",
    maxWidth: "540px",
    background: "rgba(255,255,255,0.04)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255,255,255,0.09)",
    borderRadius: "20px",
    padding: "2rem",
    display: "flex",
    flexDirection: "column",
    gap: "1.2rem",
  },

  // Drop zone
  dropZone: {
    border: "1.5px dashed rgba(255,255,255,0.15)",
    borderRadius: "14px",
    padding: "2.5rem 1.5rem",
    cursor: "pointer",
    textAlign: "center",
    transition: "all 0.2s ease",
    background: "rgba(255,255,255,0.02)",
  },
  dropZoneActive: {
    border: "1.5px dashed #7c5cfc",
    background: "rgba(124,92,252,0.07)",
  },
  dropZoneHasFile: {
    border: "1.5px solid rgba(0,210,190,0.3)",
    background: "rgba(0,210,190,0.04)",
    cursor: "default",
  },
  dropContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0.6rem",
  },
  uploadIcon: {
    width: "56px",
    height: "56px",
    borderRadius: "14px",
    background: "rgba(124,92,252,0.12)",
    border: "1px solid rgba(124,92,252,0.2)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#7c5cfc",
    marginBottom: "0.4rem",
  },
  dropLabel: { fontSize: "1rem", fontWeight: 600, color: "#fff" },
  dropSub: { fontSize: "0.8rem", color: "rgba(255,255,255,0.35)" },

  fileInfo: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    textAlign: "left",
  },
  fileIcon: { fontSize: "2rem" },
  fileName: {
    fontWeight: 600,
    fontSize: "0.95rem",
    color: "#fff",
    wordBreak: "break-all",
  },
  fileSize: {
    fontSize: "0.78rem",
    color: "rgba(255,255,255,0.4)",
    marginTop: "2px",
  },
  removeBtn: {
    marginLeft: "auto",
    background: "rgba(255,80,80,0.12)",
    border: "1px solid rgba(255,80,80,0.25)",
    color: "#ff6b6b",
    borderRadius: "8px",
    width: "32px",
    height: "32px",
    cursor: "pointer",
    fontSize: "0.85rem",
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  // Language select
  selectWrap: { display: "flex", flexDirection: "column", gap: "0.5rem" },
  selectLabel: {
    fontSize: "0.82rem",
    color: "rgba(255,255,255,0.4)",
    fontWeight: 500,
    letterSpacing: "0.05em",
    textTransform: "uppercase",
  },
  selectContainer: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    background: "white",
  },
  flagPreview: {
    position: "absolute",
    left: "0.9rem",
    fontSize: "1.1rem",
    pointerEvents: "none",
    zIndex: 2,
  },
  select: {
    width: "100%",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "12px",
    color: "black",
    fontSize: "0.95rem",
    padding: "0.8rem 2.4rem 0.8rem 1rem",
    appearance: "none",
    cursor: "pointer",
    outline: "none",
    transition: "border-color 0.2s",
  },
  selectChevron: {
    position: "absolute",
    right: "1rem",
    color: "rgba(255,255,255,0.3)",
    pointerEvents: "none",
    fontSize: "0.9rem",
  },

  // Error
  error: {
    background: "rgba(255,80,80,0.1)",
    border: "1px solid rgba(255,80,80,0.2)",
    borderRadius: "10px",
    padding: "0.7rem 1rem",
    fontSize: "0.85rem",
    color: "#ff9999",
  },

  // Submit
  submitBtn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.6rem",
    background: "linear-gradient(135deg, #7c5cfc 0%, #5b3fd4 100%)",
    border: "none",
    borderRadius: "12px",
    color: "#fff",
    fontSize: "1rem",
    fontWeight: 600,
    padding: "0.9rem 1.5rem",
    cursor: "pointer",
    letterSpacing: "-0.01em",
    boxShadow: "0 4px 24px rgba(124,92,252,0.35)",
    transition: "transform 0.15s, box-shadow 0.15s",
  },

  // Success
  successCard: {
    width: "100%",
    maxWidth: "540px",
    background: "rgba(0,210,190,0.06)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(0,210,190,0.2)",
    borderRadius: "20px",
    padding: "3rem 2rem",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "1rem",
    textAlign: "center",
  },
  successIcon: {
    fontSize: "2.5rem",
    color: "#00d2be",
    animation: "pulse 2s infinite",
  },
  successTitle: {
    fontSize: "1.6rem",
    fontWeight: 700,
    color: "#fff",
    margin: 0,
  },
  successDesc: {
    fontSize: "0.95rem",
    color: "rgba(255,255,255,0.55)",
    lineHeight: 1.7,
    margin: 0,
  },
  resetBtn: {
    marginTop: "0.5rem",
    background: "rgba(0,210,190,0.1)",
    border: "1px solid rgba(0,210,190,0.3)",
    color: "#00d2be",
    borderRadius: "10px",
    padding: "0.65rem 1.4rem",
    fontSize: "0.9rem",
    cursor: "pointer",
    fontWeight: 500,
  },

  // Sections
  section: {
    position: "relative",
    zIndex: 5,
    maxWidth: "900px",
    margin: "0 auto",
    padding: "5rem 2rem",
  },
  sectionLabel: {
    fontSize: "0.75rem",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: "#7c5cfc",
    fontWeight: 600,
    marginBottom: "0.8rem",
  },
  sectionTitle: {
    fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
    fontWeight: 700,
    color: "#fff",
    letterSpacing: "-0.03em",
    margin: "0 0 3rem",
  },

  // Steps
  steps: { display: "flex", gap: "2rem", flexWrap: "wrap" },
  step: {
    flex: "1 1 200px",
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: "16px",
    padding: "1.8rem",
  },
  stepNum: {
    fontSize: "2rem",
    fontWeight: 800,
    color: "rgba(124,92,252,0.4)",
    letterSpacing: "-0.05em",
    marginBottom: "1rem",
  },
  stepTitle: {
    fontSize: "1.05rem",
    fontWeight: 700,
    color: "#fff",
    marginBottom: "0.4rem",
  },
  stepDesc: {
    fontSize: "0.87rem",
    color: "rgba(255,255,255,0.4)",
    lineHeight: 1.5,
  },

  // Language grid
  langGrid: { display: "flex", flexWrap: "wrap", gap: "0.6rem" },
  langChip: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "100px",
    padding: "0.4rem 0.9rem",
    fontSize: "0.85rem",
    color: "rgba(255,255,255,0.7)",
  },
  langChipMore: {
    background: "rgba(124,92,252,0.12)",
    border: "1px solid rgba(124,92,252,0.25)",
    color: "#a88fff",
  },
  langName: { fontSize: "0.82rem" },

  // Footer
  footer: {
    position: "relative",
    zIndex: 5,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1.5rem 2.5rem",
    borderTop: "1px solid rgba(255,255,255,0.06)",
    color: "rgba(255,255,255,0.3)",
    fontSize: "0.82rem",
  },
  footerNote: { color: "rgba(255,255,255,0.2)", fontSize: "0.8rem" },
};
