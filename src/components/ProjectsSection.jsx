import { useState } from 'react'
import { portfolioContent } from '../data/content'
import BlueprintCard from './BlueprintCard'

export default function ProjectsSection() {
  const { projects } = portfolioContent
  const [activeFilter, setActiveFilter] = useState('All')

  const categories = ['All', 'Security / PQC', 'ML / AI', 'Web / Tools']

  const filteredProjects = projects.filter((p) => {
    if (activeFilter === 'All') return true
    if (activeFilter === 'Security / PQC') return p.category.includes('Security') || p.category.includes('PQC')
    if (activeFilter === 'ML / AI') return p.category.includes('ML') || p.category.includes('AI')
    if (activeFilter === 'Web / Tools') return p.category.includes('Web') || p.category.includes('Tools')
    return true
  })

  return (
    <section id="projects" className="page-section">
      <div className="section-header">
        <div className="section-tag">// 03. FEATURED SCHEMATICS</div>
        <h2 className="section-title-outlined">RESEARCH &amp; PROJECT DEPLOYMENTS</h2>
      </div>

      {/* Filter Bar */}
      <div className="bp-filter-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`bp-filter-btn ${activeFilter === cat ? 'active' : ''}`}
            onClick={() => setActiveFilter(cat)}
            aria-pressed={activeFilter === cat}
          >
            {cat} {cat === 'All' ? `(${projects.length})` : ''}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="bp-projects-grid">
        {filteredProjects.map((project, idx) => (
          <BlueprintCard key={project.id} project={project} index={idx} />
        ))}
      </div>
    </section>
  )
}
