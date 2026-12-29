import { StrictMode, lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider, Navigate, Link, useRouteError } from 'react-router-dom'
import './index.css'
import './styles/pages.css'
import RootLayout from './pages/RootLayout'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ProjectsPage from './pages/ProjectsPage'
import SkillsPage from './pages/SkillsPage'
import EducationPage from './pages/EducationPage'
import CertificationsPage from './pages/CertificationsPage'
import WorkshopsPage from './pages/WorkshopsPage'
import ExperiencePage from './pages/ExperiencePage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'

const WorldPage = lazy(() => import('./pages/WorldPage'))

function WorldFallback() {
  return (
    <div
      style={{
        height: 'calc(100dvh - 73px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.75rem',
        backgroundColor: '#090B0E',
        color: 'var(--ink-primary)',
      }}
    >
      <div className="mono-label" style={{ color: 'var(--accent)' }}>
        Loading 3D World...
      </div>
      <div style={{ fontSize: '0.95rem', color: 'var(--ink-muted)' }}>
        Preparing Three.js proving ground
      </div>
    </div>
  )
}

function WorldErrorElement() {
  const error = useRouteError()
  return (
    <div
      className="container"
      style={{
        minHeight: 'calc(100dvh - 73px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        gap: '1rem',
      }}
    >
      <div className="mono-label" style={{ color: 'var(--accent)' }}>
        3D World Failed to Load
      </div>
      <h1 className="section-heading" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
        Unable to start the interactive 3D view.
      </h1>
      <p style={{ color: 'var(--ink-muted)', maxWidth: '52ch', lineHeight: 1.6 }}>
        {error?.message || 'A module failed to load. Please retry or return to the classic overview.'}
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.5rem' }}>
        <button
          type="button"
          className="btn-primary"
          onClick={() => window.location.reload()}
        >
          Retry
        </button>
        <Link to="/" className="btn-secondary">
          Back to Overview
        </Link>
      </div>
    </div>
  )
}

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      {
        path: '/world',
        errorElement: <WorldErrorElement />,
        element: (
          <Suspense fallback={<WorldFallback />}>
            <WorldPage />
          </Suspense>
        ),
      },
      { path: '/classic', element: <Navigate to="/" replace /> },
      { path: '/about', element: <AboutPage /> },
      { path: '/projects', element: <ProjectsPage /> },
      { path: '/skills', element: <SkillsPage /> },
      { path: '/education', element: <EducationPage /> },
      { path: '/certifications', element: <CertificationsPage /> },
      { path: '/workshops', element: <WorkshopsPage /> },
      { path: '/internships', element: <ExperiencePage /> },
      { path: '/experience', element: <Navigate to="/internships" replace /> },
      { path: '/contact', element: <ContactPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
], {
  basename: import.meta.env.VITE_BASE_PATH || '/'
})

// Register Service Worker for caching certification images (production only)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    if (import.meta.env.PROD) {
      const swUrl = `${import.meta.env.BASE_URL || '/'}sw.js`
      navigator.serviceWorker.register(swUrl).then(
        (registration) => {
          console.log('SW registered: ', registration.scope);
        },
        (error) => {
          console.log('SW registration failed: ', error);
        }
      );
    } else {
      navigator.serviceWorker.getRegistrations().then((registrations) => {
        registrations.forEach((reg) => reg.unregister());
      });
      caches.keys().then((keys) => keys.forEach((k) => caches.delete(k)));
    }
  });
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
