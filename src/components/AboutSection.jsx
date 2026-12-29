import { portfolioContent } from '../data/content'

export default function AboutSection() {
  const { personalInfo, about } = portfolioContent

  return (
    <section id="about" className="page-section">
      <div className="section-header">
        <div className="section-tag">// 02. SYSTEM DOSSIER</div>
        <h2 className="section-title-outlined">ABOUT THE RESEARCHER</h2>
      </div>

      <div className="about-grid">
        {/* Main Dossier Blueprint Card */}
        <div className="blueprint-card about-card glass">
          <div className="bp-grid" />
          <div className="bp-scan" />
          <div className="bp-border" />

          {/* Wireframe corners */}
          <div className="bp-wireframe-corner bp-tl" />
          <div className="bp-wireframe-corner bp-tr" />
          <div className="bp-wireframe-corner bp-bl" />
          <div className="bp-wireframe-corner bp-br" />

          <div className="bp-card-header">
            <span className="bp-annotation">// DOSSIER: HARI_SARAVANAN_M</span>
            <span className="bp-status-badge">STATUS: VERIFIED</span>
          </div>

          <h3 className="about-heading">{about.headline}</h3>

          {about.paragraphs.map((p, idx) => (
            <p key={idx} className="about-text" dangerouslySetInnerHTML={{ __html: p }} />
          ))}

          {/* What I'm Looking For */}
          <div className="bp-dimension-h" style={{ margin: '1.5rem 0 1rem' }}>
            <span>──</span>
            <span className="bp-dim-label">OBJECTIVE / LOOKING FOR</span>
            <span>──</span>
          </div>
          <p className="about-text" style={{ color: 'var(--primary-cyan)', fontStyle: 'italic' }}>
            {about.lookingFor}
          </p>

          {/* Social Links Row */}
          <div className="about-links">
            <a href={personalInfo.links.github} target="_blank" rel="noopener noreferrer" className="btn glass btn-sm">
              💻 GitHub (@harisaravananm)
            </a>
            <a href={personalInfo.links.linkedin} target="_blank" rel="noopener noreferrer" className="btn glass btn-sm">
              🔗 LinkedIn Profile
            </a>
            <a href={personalInfo.links.huggingface} target="_blank" rel="noopener noreferrer" className="btn glass btn-sm">
              🤗 Hugging Face Spaces
            </a>
          </div>
        </div>

        {/* Feature Cards Stack */}
        <div className="about-side-stack">
          <div className="blueprint-card glass side-card">
            <div className="bp-card-icon">🛡️</div>
            <div className="bp-card-content">
              <h4>Post-Quantum Cryptography</h4>
              <p>Specialized in NIST PQC standards (ML-DSA-65, ML-KEM-768) to protect software systems against quantum threats.</p>
            </div>
          </div>

          <div className="blueprint-card glass side-card">
            <div className="bp-card-icon">🧠</div>
            <div className="bp-card-content">
              <h4>Explainable AI &amp; Threat Detection</h4>
              <p>Developing hybrid RF-LSTM ransomware kill-chain detectors with SHAP &amp; LIME interpretability.</p>
            </div>
          </div>

          <div className="blueprint-card glass side-card">
            <div className="bp-card-icon">🏆</div>
            <div className="bp-card-content">
              <h4>National Competition Record</h4>
              <p>Active finalist in Google Solution Challenge, Kaggle Gemma, ISRO BAH, and MSME innovation hackathons.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
