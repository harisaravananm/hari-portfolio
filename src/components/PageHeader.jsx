export default function PageHeader({ number, label, title, subtitle, stats = [] }) {
  return (
    <div className="page-hero animate">
      <div className="section-tag" style={{ marginBottom: '0.5rem' }}>// {number}. {label}</div>
      <h1 className="page-hero-title" style={{ textTransform: 'uppercase' }}>{title}</h1>
      {subtitle && <p className="page-hero-sub">{subtitle}</p>}

      {stats.length > 0 && (
        <div className="page-hero-stats" style={{ marginTop: '1.5rem' }}>
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-item">
              <span className="stat-number">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
