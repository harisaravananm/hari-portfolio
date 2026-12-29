import { portfolioContent } from '../data/content'

export default function EducationSection() {
  const { education } = portfolioContent

  return (
    <section id="education" className="page-section">
      <div className="section-header">
        <div className="section-tag">// 05. ACADEMIC &amp; COMPETITION RECORD</div>
        <h2 className="section-title-outlined">EDUCATION &amp; RESEARCH MILESTONES</h2>
      </div>

      <div className="education-container">
        {education.map((item) => (
          <div key={item.id} className="blueprint-card edu-card glass">
            <div className="bp-grid" />
            <div className="bp-scan" />
            <div className="bp-border" />

            {/* Wireframe corners */}
            <div className="bp-wireframe-corner bp-tl" />
            <div className="bp-wireframe-corner bp-tr" />
            <div className="bp-wireframe-corner bp-bl" />
            <div className="bp-wireframe-corner bp-br" />

            <div className="edu-card-top">
              <div className="edu-degree-wrap">
                <span className="edu-icon">🎓</span>
                <div>
                  <h3 className="edu-degree">{item.degree}</h3>
                  <div className="edu-inst">{item.institution}</div>
                </div>
              </div>
              <div className="edu-meta-badge">
                <span className="edu-score">{item.score}</span>
                <span className="edu-period">{item.period}</span>
              </div>
            </div>

            <div className="bp-dimension-h" style={{ margin: '1.5rem 0 1rem' }}>
              <span>──</span>
              <span className="bp-dim-label">RESEARCH HIGHLIGHTS &amp; COMPETITIONS</span>
              <span>──</span>
            </div>

            <ul className="edu-highlights">
              {item.highlights.map((h, idx) => (
                <li key={idx}>
                  <span className="edu-bullet">⚡</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
