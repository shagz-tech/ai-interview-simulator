import SkillBar from '../components/SkillBar'
import { skills, report } from '../data/mock'

const R = 70
const C = 2 * Math.PI * R

export default function Report() {
  return (
    <>
      <div>
        <div className="eyebrow">Interview Report</div>
        <h1 className="page-title">Performance &amp; Feedback</h1>
      </div>

      <div className="report-top">
        <section className="card score-card">
          <div className="muted">Overall Score</div>
          <svg viewBox="0 0 200 200" width="190" height="190">
            <defs>
              <linearGradient id="ringGrad" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#4FC3FF" />
                <stop offset="1" stopColor="#8B6CF6" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r={R} fill="none" stroke="#1C2142" strokeWidth="14" />
            <circle cx="100" cy="100" r={R} fill="none" stroke="url(#ringGrad)" strokeWidth="14"
              strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - report.overall / 100)}
              transform="rotate(-90 100 100)" />
            <text x="100" y="114" textAnchor="middle" fill="#fff" fontSize="40" fontWeight="800">{report.overall}%</text>
          </svg>
          <span className="badge">{report.label.toUpperCase()}</span>
        </section>
        <section className="card">
          <h2>Skill Analysis</h2>
          {skills.map(s => <SkillBar key={s.name} {...s} />)}
        </section>
      </div>

      <h2 className="section-title">Question-wise Feedback</h2>
      <div className="fb-grid">
        {report.feedback.map(f => (
          <div className="card" key={f.q}>
            <div className="fb-head"><span>{f.q}</span><span className="fb-score">{f.score}</span></div>
            <p className="muted">{f.text}</p>
          </div>
        ))}
      </div>

      <div className="grid-eq">
        <section className="card">
          <h2 className="good">✔ Strengths</h2>
          <ul className="list">{report.strengths.map(s => <li key={s}>{s}</li>)}</ul>
        </section>
        <section className="card">
          <h2 className="warn">⚑ Areas to Improve</h2>
          <ul className="list">{report.improve.map(s => <li key={s}>{s}</li>)}</ul>
        </section>
      </div>
    </>
  )
}