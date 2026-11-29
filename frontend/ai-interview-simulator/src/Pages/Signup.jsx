import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Signup() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')

  const change = e => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = e => {
    e.preventDefault()
    if (form.password.length < 6) return setError('Password kam se kam 6 characters ka rakho')
    if (form.password !== form.confirm) return setError('Dono passwords match nahi kar rahe')
    setError('')
    // Backend ready hone par yahan /auth/register ki API call lagegi
    navigate('/login')
  }

  return (
    <form className="card auth-card" onSubmit={submit}>
      <div className="eyebrow center">Get started</div>
      <h1 className="auth-title">Create your account</h1>
      <p className="muted center">Start practicing AI-powered mock interviews.</p>
      <label className="field">Full Name
        <input name="name" required placeholder="Your full name" value={form.name} onChange={change} />
      </label>
      <label className="field">Email
        <input name="email" type="email" required placeholder="you@example.com" value={form.email} onChange={change} />
      </label>
      <label className="field">Password
        <input name="password" type="password" required placeholder="Create a password" value={form.password} onChange={change} />
      </label>
      <label className="field">Confirm Password
        <input name="confirm" type="password" required placeholder="Re-enter password" value={form.confirm} onChange={change} />
      </label>
      {error && <div className="error">{error}</div>}
      <button className="btn full" type="submit">Create Account →</button>
      <p className="muted center small">Already have an account? <Link to="/login" className="lav">Login</Link></p>
    </form>
  )
}