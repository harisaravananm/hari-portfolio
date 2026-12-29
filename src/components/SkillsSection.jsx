import { portfolioContent } from '../data/content'

export default function SkillsSection() {
  const { skills } = portfolioContent

  return (
    <section id="skills" className="page-section">
      <div className="section-header">
        <div className="section-tag">// 04. SYSTEM CAPABILITIES</div>
        <h2 className="section-title-outlined">TECHNICAL SKILLS &amp; DOMAINS</h2>
      </div>

      <div className="skills-grid">
        {skills.map((cat, idx) => (
          <div key={cat.id} className="blueprint-card skill-cat-card glass" style={{ animationDelay: `${idx * 0.1}s` }}>
            <div className="bp-grid" />
            <div className="bp-scan" />
            <div className="bp-border" />

            {/* Wireframe corners */}
            <div className="bp-wireframe-corner bp-tl" />
            <div className="bp-wireframe-corner bp-tr" />
            <div className="bp-wireframe-corner bp-bl" />
            <div className="bp-wireframe-corner bp-br" />

            <div className="bp-card-header">
              <span className="skill-cat-icon">{cat.icon}</span>
              <span className="bp-annotation">// MATRIX_0{idx + 1}</span>
            </div>

            <h3 className="skill-cat-title">{cat.title}</h3>
            <p className="skill-cat-desc">{cat.description}</p>

            <div className="skills-list">
              {cat.items.map((skill) => (
                <div key={skill.name} className="skill-item-row">
                  <div className="skill-item-header">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-badge">{skill.level}</span>
                  </div>
                  <div className="skill-bar-bg">
                    <div
                      className="skill-bar-fill"
                      style={{
                        width: skill.level.includes('Specialist') || skill.level.includes('Expert') ? '92%' : '82%'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
