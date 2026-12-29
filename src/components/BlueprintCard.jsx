import { memo } from 'react'

const BlueprintCard = memo(function BlueprintCard({ project, index }) {
  const { title, shortDesc, longDesc, tech, link, github, icon, badge, category, metrics } = project

  return (
    <div className="blueprint-card project-card-bp glass" style={{ animationDelay: `${index * 0.12}s` }}>
      {/* Blueprint grid overlay */}
      <div className="bp-grid" />
      {/* Laser Scan line */}
      <div className="bp-scan" />
      {/* Animated gradient border */}
      <div className="bp-border" />

      {/* Wireframe Corners */}
      <div className="bp-wireframe-corner bp-tl" />
      <div className="bp-wireframe-corner bp-tr" />
      <div className="bp-wireframe-corner bp-bl" />
      <div className="bp-wireframe-corner bp-br" />

      {/* Card Header Annotations */}
      <div className="bp-card-top">
        <div className="bp-category-tag">
          <span className="bp-icon">{icon}</span>
          <span className="bp-cat-name">{category}</span>
        </div>
        {badge && <span className="bp-badge-highlight">{badge}</span>}
      </div>

      {/* Dimension Line */}
      <div className="bp-dimension-h">
        <span>──</span>
        <span className="bp-dim-label">DIM: {tech.length} TECH STACK</span>
        <span>──</span>
      </div>

      {/* Title Stack */}
      <div className="bp-title-wrap">
        <h3 className="bp-title-outlined">{title}</h3>
        <h3 className="bp-title-solid">{title}</h3>
      </div>

      <div className="bp-annotation">
        <span>// sys.config: deployed</span>
        {metrics && <span className="bp-metrics">{metrics}</span>}
      </div>

      <p className="bp-desc">{shortDesc || longDesc}</p>

      {/* Tech Stack Pills */}
      <div className="bp-tech-stack">
        {tech.map((t) => (
          <span key={t} className="bp-tech-item">{t}</span>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="bp-links">
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm bp-btn">
            Live Project ↗
          </a>
        )}
        {github && (
          <a href={github} target="_blank" rel="noopener noreferrer" className="btn glass btn-sm bp-btn">
            GitHub Code
          </a>
        )}
      </div>
    </div>
  )
})

export default BlueprintCard
