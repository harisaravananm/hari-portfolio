import { Link } from 'react-router-dom'
import { portfolioData } from '../data/portfolioData'
import AgenticConsole from './AgenticConsole'

export default function HeroSection() {
  const { personalInfo } = portfolioData

  return (
    <section id="home" className="hero-section page-section">
      <div className="hero-content">
        {/* Monospace Badge */}
        <div className="bp-badge-mono animate">
          <span className="bp-badge-dot" />
          <span>sys_id: hari_saravanan_m · pqc_ai_security · batch 2027</span>
        </div>

        {/* Dual Layer Outlined Title Stack */}
        <div className="bp-hero-title-stack animate">
          <h1 className="bp-hero-title-outlined">HARI SARAVANAN M</h1>
          <h1 className="bp-hero-title-solid">HARI SARAVANAN M</h1>
        </div>

        {/* Subtitle */}
        <h2 className="bp-hero-subtitle animate">
          {personalInfo.title}
        </h2>

        <p className="bp-hero-desc animate">
          undergraduate computer science engineer at <strong>{personalInfo.college}</strong> (cgpa 8.25).
          building <strong>post-quantum cryptographic systems (ml-dsa-65, ml-kem-768)</strong>, explainable ransomware threat detectors (rf-lstm + shap/lime), and modern full-stack web applications.
        </p>

        {/* Research Tech Pills */}
        <div className="bp-hero-pills animate">
          <span className="bp-pill bp-pill-cyan">🛡️ nist pqc (ml-dsa-65 / ml-kem-768)</span>
          <span className="bp-pill bp-pill-indigo">🧠 hybrid rf-lstm &amp; shap/lime</span>
          <span className="bp-pill bp-pill-emerald">🤗 hugging face spaces</span>
          <span className="bp-pill bp-pill-amber">🌐 edge webextension api</span>
        </div>

        {/* Mission-Control Agentic Console */}
        <div className="animate" style={{ width: '100%', marginBottom: '2.5rem' }}>
          <AgenticConsole />
        </div>

        {/* CTA Buttons */}
        <div className="bp-hero-ctas animate">
          <Link to="/projects" className="btn btn-primary bp-btn-glow">
            <span>[ explore schematics ]</span>
          </Link>
          <a href={personalInfo.links.github} target="_blank" rel="noopener noreferrer" className="btn glass bp-btn-glass">
            <span>💻 github repo</span>
          </a>
          <a href={personalInfo.links.linkedin} target="_blank" rel="noopener noreferrer" className="btn glass bp-btn-glass">
            <span>🔗 linkedin</span>
          </a>
        </div>

        {/* System Telemetry Metrics Bar */}
        <div className="bp-telemetry-bar glass animate">
          <div className="bp-telemetry-item">
            <span className="bp-telemetry-val">99.4%</span>
            <span className="bp-telemetry-lbl">THREAT DETECTION</span>
          </div>
          <div className="bp-telemetry-divider" />
          <div className="bp-telemetry-item">
            <span className="bp-telemetry-val">{personalInfo.cgpa}</span>
            <span className="bp-telemetry-lbl">ACADEMIC CGPA</span>
          </div>
          <div className="bp-telemetry-divider" />
          <div className="bp-telemetry-item">
            <span className="bp-telemetry-val">NIST PQC</span>
            <span className="bp-telemetry-lbl">POST-QUANTUM SPEC</span>
          </div>
          <div className="bp-telemetry-divider" />
          <div className="bp-telemetry-item">
            <span className="bp-telemetry-val">2023 - 2027</span>
            <span className="bp-telemetry-lbl">B.TECH AI &amp; ML</span>
          </div>
        </div>
      </div>
    </section>
  )
}
