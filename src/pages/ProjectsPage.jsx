import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { portfolioContent } from '../data/content'
import ProjectDetailModal from '../components/ProjectDetailModal'
import ProjectCard from '../components/ProjectCard'
import { RevealBlock, SNAP_SPRING } from '../components/MotionPrimitives'

const GITHUB_USER = 'harisaravananm'
const GH_CACHE_KEY = 'gh_repos_harisaravananm_v1'
const GH_CACHE_TTL = 15 * 60 * 1000 // 15 minutes

function useLatestGitHubRepos() {
  const [repos, setRepos] = useState([])

  useEffect(() => {
    let cancelled = false

    try {
      const raw = sessionStorage.getItem(GH_CACHE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (parsed && Date.now() - parsed.ts < GH_CACHE_TTL && Array.isArray(parsed.data)) {
          setRepos(parsed.data)
          return
        }
      }
    } catch {
      // Ignore storage errors
    }

    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=6`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !Array.isArray(data)) return
        const cleaned = data
          .filter((r) => !r.fork)
          .slice(0, 6)
          .map((r) => ({
            id: r.id,
            name: r.name,
            description: r.description,
            url: r.html_url,
            language: r.language,
            stars: r.stargazers_count,
            updatedAt: r.updated_at,
          }))
        if (cleaned.length > 0) {
          setRepos(cleaned)
          try {
            sessionStorage.setItem(GH_CACHE_KEY, JSON.stringify({ ts: Date.now(), data: cleaned }))
          } catch {
            // Ignore quota errors
          }
        }
      })
      .catch(() => {
        // Silently hide section if GitHub API is unreachable
      })

    return () => {
      cancelled = true
    }
  }, [])

  return repos
}

export default function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeProject, setActiveProject] = useState(null)
  const prefersReduced = useReducedMotion()
  const repos = useLatestGitHubRepos()
  const { projects, projectCategories, personalInfo } = portfolioContent

  useEffect(() => {
    document.title = `Selected Work | ${personalInfo.name}`
  }, [personalInfo.name])

  useEffect(() => {
    const highlightId = searchParams.get('highlight')
    if (highlightId) {
      const found = projects.find((p) => p.id === highlightId)
      if (found) setActiveProject(found)
    }
  }, [searchParams, projects])

  const handleCloseModal = () => {
    setActiveProject(null)
    if (searchParams.has('highlight')) {
      setSearchParams({}, { replace: true })
    }
  }

  const filtered =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory)

  return (
    <div className="page-shell container">
      <RevealBlock>
        <div className="mono-label" style={{ color: 'var(--accent)', marginBottom: '0.6rem' }}>
          Engineering & Research Archive
        </div>
        <h1 className="display-title" style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)', marginBottom: '1rem' }}>
          Selected Work
        </h1>
        <p style={{ color: 'var(--ink-muted)', fontSize: '1.05rem', lineHeight: 1.6, maxWidth: '58ch', marginBottom: '2rem' }}>
          Post-quantum cryptographic frameworks, explainable malware detection pipelines, and deployed AI/web utilities.
        </p>
      </RevealBlock>

      <div className="filter-bar" role="tablist" aria-label="Filter projects">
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
                <motion.span layoutId="projects-page-filter" transition={SNAP_SPRING} className="filter-btn-bg" />
              )}
              <span className="filter-btn-label">{cat}</span>
            </button>
          )
        })}
      </div>

      <motion.div layout={!prefersReduced} className="grid-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onViewCaseStudy={setActiveProject}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Latest Public GitHub Repositories (auto-hidden on failure) */}
      {repos.length > 0 && (
        <section className="section-block" style={{ marginTop: 'clamp(3rem, 6vw, 4.5rem)' }}>
          <RevealBlock>
            <div className="section-header-row">
              <div>
                <div className="mono-label" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>
                  Live Feed // GitHub API
                </div>
                <h2 className="section-heading">Latest Repositories</h2>
              </div>
              <a
                href={`https://github.com/${GITHUB_USER}`}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                View GitHub
              </a>
            </div>
          </RevealBlock>

          <div className="grid-3">
            {repos.map((repo, idx) => (
              <RevealBlock key={repo.id} delay={idx * 0.03}>
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="ledger-card project-card-hover"
                  data-glow
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    padding: '1.35rem',
                    height: '100%',
                  }}
                >
                  <div>
                    <div className="mono-label" style={{ color: 'var(--accent)', marginBottom: '0.45rem' }}>
                      {repo.language || 'Repository'}
                    </div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.15rem',
                        fontWeight: 700,
                        lineHeight: 1.25,
                        marginBottom: '0.5rem',
                        wordBreak: 'break-word',
                      }}
                    >
                      {repo.name}
                    </h3>
                    {repo.description && (
                      <p style={{ color: 'var(--ink-muted)', fontSize: '0.94rem', lineHeight: 1.55 }}>
                        {repo.description}
                      </p>
                    )}
                  </div>
                  <div className="mono-label" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                    <span>{repo.stars > 0 ? `★ ${repo.stars}` : 'Public'}</span>
                    <span>{new Date(repo.updatedAt).toLocaleDateString()}</span>
                  </div>
                </a>
              </RevealBlock>
            ))}
          </div>
        </section>
      )}

      <ProjectDetailModal project={activeProject} onClose={handleCloseModal} />
    </div>
  )
}
