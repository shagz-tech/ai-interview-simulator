import { Link } from 'react-router-dom'
import SkillBar from '../components/SkillBar'
import { stats, trend, skills, recent } from '../data/mock'

const pts = trend.map((v, i) => [30 + i * (460 / (trend.length - 1)), 200 - v * 1.9])

export default function Dashboard() {
  const line = pts.map(p => p.join(',')).join(' ')
  return (
    <>
      <div className="page-head">
        <div>
          <div className="eyebrow">Dashboard</div>
          <h1 className="page-title">Welcome back 👋</h1>
          <p className="muted">Ready for your next practice session?</p>
        </div>
        <Link to="/interview" className="btn">Start Interview →</Link>
      </div>

      <div className="stats">
        {stats.map(s => (
          <div className="card stat" key={s.label}>
            <div className="muted">{s.label}</div>
            <div className="stat-value">{s.value}</div>
            <div className="note">Sample data</div>
          </div>
        ))}
      </div>

      <div className="grid2">
        <section className="card">
          <h2>Performance Overview</h2>
          <svg viewBox="0 0 520 230" width="100%">
            <defs>
              <linearGradient id="lineGrad" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#7B6CF6" />
                <stop offset="1" stopColor="#4FC3FF" />
              </linearGradient>
            </defs>
            {[60, 110, 160].map(y => <line key={y} x1="20" x2="500" y1={y} y2={y} stroke="#1C2142" />)}
            <polyline points={line} fill="none" stroke="url(#lineGrad)" strokeWidth="3" strokeLinejoin="round" />
            {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill="#B7A9FF" />)}
          </svg>
        </section>
        <section className="card">
          <h2>Skill Breakdown</h2>
          {skills.map(s => <SkillBar key={s.name} {...s} />)}
        </section>
      </div>

      <section className="card">
        <h2>Recent Interviews</h2>
        <table className="table">
          <thead><tr><th>Role</th><th>Date</th><th>Score</th><th>Status</th></tr></thead>
          <tbody>
            {recent.map(r => (
              <tr key={r.date}>
                <td>{r.role}</td><td className="muted">{r.date}</td><td>{r.score}</td>
                <td><span className="badge">{r.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  )
}