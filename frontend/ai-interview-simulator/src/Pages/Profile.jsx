import { useState } from 'react'
import { stats, roles } from '../data/mock'

export default function Profile() {
  const [form, setForm] = useState({ name: 'Demo User', email: 'demo@example.com', role: roles[0] })
  const [saved, setSaved] = useState(false)

  const change = e => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setSaved(false)
  }

  const save = e => {
    e.preventDefault()
    // Backend ready hone par yahan profile update ki API call lagegi
    setSaved(true)
  }

  const initials = form.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()

  return (
    <>
      <div>
        <div className="eyebrow">Account</div>
        <h1 className="page-title">Profile</h1>
        <p className="muted">Apni details yahan dekho aur badlo.</p>
      </div>

      <div className="profile-grid">
        <section className="card profile-card">
          <div className="avatar">{initials || 'U'}</div>
          <h2>{form.name || 'Your Name'}</h2>
          <p className="muted">{form.email}</p>
          <div style={{ marginTop: 24, textAlign: 'left' }}>
            {stats.slice(0, 3).map(s => (
              <div className="between small" key={s.label} style={{ padding: '10px 0', borderTop: '1px solid var(--border)' }}>
                <span className="muted">{s.label}</span><span>{s.value}</span>
              </div>
            ))}
            <div className="note" style={{ marginTop: 8 }}>Sample data</div>
          </div>
        </section>

        <form className="card form-col" onSubmit={save}>
          <h2>Edit Details</h2>
          <label className="field">Full Name
            <input name="name" required value={form.name} onChange={change} />
          </label>
          <label className="field">Email
            <input name="email" type="email" required value={form.email} onChange={change} />
          </label>
          <label className="field">Preferred Role
            <select name="role" value={form.role} onChange={change}>
              {roles.map(r => <option key={r}>{r}</option>)}
            </select>
          </label>
          <button className="btn" type="submit">Save Changes</button>
          {saved && <div className="saved">✔ Changes saved (abhi sirf screen par, database me nahi)</div>}
        </form>
      </div>
    </>
  )
}