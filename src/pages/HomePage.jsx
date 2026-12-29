import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { portfolioContent } from '../data/content'
import HeroPortraitStage from '../components/HeroPortraitStage'
import QuantumLatticeStage from '../components/QuantumLatticeStage'
import ProjectDetailModal from '../components/ProjectDetailModal'
import ProjectCard from '../components/ProjectCard'
import { MagneticAction, RevealBlock, CountUpStat, SNAP_SPRING } from '../components/MotionPrimitives'
import { BackgroundBeams } from '../components/ui/background-beams'
import { Meteors } from '../components/VisualEffects'
import SplashCursor from '../components/SplashCursor'
import { assetUrl } from '../utils/assetUrl'

const TOOL_ICONS = [
  { name: 'Python', src: '/assets/icons/python.png' },
  { name: 'React', src: '/assets/icons/react.png' },
  { name: 'HTML5', src: '/assets/icons/html.png' },
  { name: 'CSS3', src: '/assets/icons/css.png' },
  { name: 'Docker', src: '/assets/icons/docker.png' },
]

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeProject, setActiveProject] = useState(null)
  const [isTouchDevice, setIsTouchDevice] = useState(false)
  const prefersReduced = useReducedMotion()
  const { personalInfo, stats, projects, projectCategories, skills } = portfolioContent

  useEffect(() => {
    document.title = 'Hari Saravanan M | AI & Post-Quantum Security Researcher'
    setIsTouchDevice(window.matchMedia('(hover: none) and (pointer: coarse)').matches)
  }, [])

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory)

  return (
    <div style={{ position: 'relative', zIndex: 1 }}>
      {/* 1. HERO (Matches uploaded mockup with real cutout photo & glowing hexagon) */}
      <section className="container" style={{ position: 'relative', overflow: 'hidden', paddingBlock: 'clamp(2.25rem, 5.5vw, 4.5rem)' }}>
        <BackgroundBeams className="opacity-25" />
        <Meteors number={8} />
        {!prefersReduced && !isTouchDevice && (
          <SplashCursor
            contained
            zIndex={0}
            quality="low"
            intensity={0.28}
            size={0.75}
            rainbow={false}
            colors={['#FF6B35', '#10B981', '#3B82F6']}
            clickSplash={false}
            intro={false}
          />
        )}

        <div className="hero-split-grid" style={{ position: 'relative', zIndex: 2 }}>
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <span className="status-pill">
                <span className="status-dot" />
                Available for Research & Engineering
              </span>
              <span className="mono-label">{personalInfo.statusLine} | {personalInfo.location}</span>
            </div>

            <h1
              className="display-title"
              style={{
                fontSize: 'clamp(2.75rem, 6vw, 5.1rem)',
                marginBottom: '0.9rem',
                marginLeft: '-0.04em',
              }}
            >
              Hari
              <br />
              Saravanan M
            </h1>

            {/* Crisp orange accent bar matching mockup */}
            <div
              aria-hidden="true"
              style={{
                width: '68px',
                height: '3px',
                backgroundColor: 'var(--accent)',
                borderRadius: '2px',
                marginBottom: '1.35rem',
              }}
            />

            <p
              style={{
                fontSize: 'clamp(1.05rem, 1.4vw, 1.2rem)',
                color: 'var(--ink-muted)',
                maxWidth: '50ch',
                lineHeight: 1.6,
                marginBottom: '2rem',
              }}
            >
              {personalInfo.valueStatement}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginBottom: '1.25rem' }}>
              <Link to="/world" className="btn-primary" style={{ padding: '0.78rem 1.15rem' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
                <span>Explore 3D World</span>
              </Link>
              <MagneticAction
                onClick={() => document.getElementById('work-ledger')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-secondary"
                style={{ padding: '0.78rem 1.1rem' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
                <span>Inspect Work</span>
              </MagneticAction>
              <MagneticAction
                href={assetUrl(personalInfo.resumeUrl)}
                download
                className="btn-secondary"
                style={{ padding: '0.78rem 1.1rem' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>Download Resume</span>
              </MagneticAction>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', alignItems: 'center' }}>
              <span className="tech-tag" style={{ color: 'var(--accent)', borderColor: 'rgba(255, 107, 53, 0.35)' }}>
                Core PQC Focus: ML-DSA-65 / ML-KEM-768
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginLeft: '0.25rem' }}>
                {TOOL_ICONS.map((icon) => (
                  <span
                    key={icon.name}
                    title={icon.name}
                    style={{
                      width: '34px',
                      height: '34px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'var(--bg-surface)',
                      border: '1px solid var(--line)',
                      borderRadius: '6px',
                      padding: '5px',
                    }}
                  >
                    <img src={assetUrl(icon.src)} alt={icon.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08, ease: 'easeOut' }}
            style={{ position: 'relative' }}
          >
            <HeroPortraitStage />
          </motion.div>
        </div>

        {/* Telemetry Strip (derived dynamically from JSON data files) */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            marginTop: 'clamp(2.25rem, 4.5vw, 3.5rem)',
            borderTop: '1px solid var(--line)',
            borderBottom: '1px solid var(--line)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          }}
        >
          {stats.map((item, idx) => (
            <div
              key={item.label}
              style={{
                padding: '1.25rem 1rem',
                borderRight: idx < stats.length - 1 ? '1px solid var(--line)' : 'none',
              }}
            >
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
                <CountUpStat
                  value={item.value}
                  numeric={item.numeric}
                  decimals={item.decimals}
                  suffix={item.suffix}
                />
              </div>
              <div className="mono-label" style={{ marginTop: '0.2rem' }}>{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. INTERACTIVE PQC PIPELINE SECTION (kept live below hero!) */}
      <section className="section-block">
        <div className="container">
          <div className="hero-split-grid">
            <RevealBlock>
              <div className="mono-label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>
                Flagship Research Pipeline
              </div>
              <h2 className="section-heading" style={{ marginBottom: '1rem' }}>
                Post-Quantum Ransomware Detection
              </h2>
              <p style={{ color: 'var(--ink-muted)', fontSize: '1.05rem', lineHeight: 1.65, maxWidth: '48ch', marginBottom: '1.5rem' }}>
                Inspect each stage of the hybrid RF-LSTM detection pipeline: telemetry capture, sequence classification, SHAP/LIME explainability, and NIST ML-DSA-65 / ML-KEM-768 secured alerts.
              </p>
              <button
                type="button"
                onClick={() => setActiveProject(projects[0])}
                className="btn-secondary"
              >
                Open Full Case Study
              </button>
            </RevealBlock>
            <RevealBlock delay={0.05}>
              <QuantumLatticeStage />
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 3. SELECTED WORK LEDGER */}
      <section id="work-ledger" className="section-block">
        <div className="container">
          <RevealBlock>
            <div className="section-header-row">
              <div>
                <div className="mono-label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>
                  Research & Engineering Ledger
                </div>
                <h2 className="section-heading">Selected Systems</h2>
              </div>
              <Link to="/projects" className="btn-secondary">
                All Projects
              </Link>
            </div>
          </RevealBlock>

          {/* Shared-element Filter Bar */}
          <div className="filter-bar" role="tablist" aria-label="Filter projects by domain">
            {projectCategories.map((cat) => {
              const active = selectedCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-active={active}
                  onClick={() => setSelectedCategory(cat)}
                  className="filter-btn"
                >
                  {active && (
                    <motion.span
                      layoutId="home-project-filter"
                      transition={SNAP_SPRING}
                      className="filter-btn-bg"
                    />
                  )}
                  <span className="filter-btn-label">{cat}</span>
                </button>
              )
            })}
          </div>

          <motion.div layout={!prefersReduced} className="grid-2">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={idx}
                  onViewCaseStudy={setActiveProject}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 4. TECHNICAL CAPABILITIES */}
      <section className="section-block">
        <div className="container">
          <RevealBlock>
            <div className="section-header-row">
              <div>
                <div className="mono-label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>
                  Technical Matrix
                </div>
                <h2 className="section-heading">Core Capabilities</h2>
              </div>
              <Link to="/skills" className="btn-secondary">
                Full Stack
              </Link>
            </div>
          </RevealBlock>

          <div className="grid-2">
            {skills.map((group, idx) => (
              <RevealBlock key={group.id} delay={idx * 0.04}>
                <div className="ledger-card" data-glow style={{ padding: 'clamp(1.35rem, 3vw, 1.85rem)', height: '100%' }}>
                  <div className="mono-label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>
                    {group.category}
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                    {group.title}
                  </h3>
                  <p style={{ color: 'var(--ink-muted)', fontSize: '1.02rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                    {group.description}
                  </p>
                  <ul style={{ listStyle: 'none', display: 'grid', gap: '0.65rem' }}>
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '0.75rem',
                          paddingBlock: '0.45rem',
                          borderBottom: '1px solid var(--line)',
                          fontSize: '1rem',
                        }}
                      >
                        <span>{item.name}</span>
                        {item.route ? (
                          <Link
                            to={item.route}
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.875rem',
                              color: 'var(--accent)',
                              whiteSpace: 'nowrap',
                              textDecoration: 'underline',
                              textUnderlineOffset: '3px',
                            }}
                          >
                            {item.projectLabel}
                          </Link>
                        ) : item.projectId ? (
                          <Link
                            to={`/projects?highlight=${item.projectId}`}
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.875rem',
                              color: 'var(--accent)',
                              whiteSpace: 'nowrap',
                              textDecoration: 'underline',
                              textUnderlineOffset: '3px',
                            }}
                          >
                            {item.projectLabel}
                          </Link>
                        ) : (
                          <span className="mono-label" style={{ color: 'var(--ink-dim)', fontSize: '0.82rem' }}>
                            Core Skill
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CLOSING CONTACT BAND */}
      <section className="section-block">
        <div className="container">
          <RevealBlock>
            <div
              className="ledger-card"
              style={{
                padding: 'clamp(2rem, 5vw, 3.5rem)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '2rem',
              }}
            >
              <div>
                <div className="mono-label" style={{ color: 'var(--accent)', marginBottom: '0.6rem' }}>
                  Open for Collaboration
                </div>
                <h2 className="section-heading" style={{ maxWidth: '18ch' }}>
                  Let us build resilient systems.
                </h2>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                <Link to="/contact" className="btn-primary">
                  Initiate Contact
                </Link>
                <Link to="/certifications" className="btn-secondary">
                  View Certifications
                </Link>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      <ProjectDetailModal project={activeProject} onClose={() => setActiveProject(null)} />

      <style>{`
        .hero-split-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.18fr) minmax(0, 0.82fr);
          gap: clamp(1.75rem, 4vw, 3rem);
          align-items: center;
        }
        .hero-split-grid > * {
          min-width: 0;
        }
        @media (max-width: 960px) {
          .hero-split-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }
      `}</style>
    </div>
  )
}
