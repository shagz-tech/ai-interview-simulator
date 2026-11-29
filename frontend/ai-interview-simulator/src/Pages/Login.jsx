import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submit = e => {
    e.preventDefault()
    // Backend ready hone par yahan /auth/login ki API call lagegi
    navigate('/dashboard')
  }

  return (
    <form className="card auth-card" onSubmit={submit}>
      <div className="eyebrow center">Welcome back</div>
      <h1 className="auth-title">Login to your account</h1>
      <p className="muted center">Continue your interview practice journey.</p>
      <label className="field">Email
        <input type="email" required placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
      </label>
      <label className="field">Password
        <input type="password" required placeholder="••••••••••" value={password} onChange={e => setPassword(e.target.value)} />
      </label>
      <div className="between small muted">
        <label className="check"><input type="checkbox" /> Remember me</label>
        <a href="#" className="lav">Forgot password?</a>
      </div>
      <button className="btn full" type="submit">Login →</button>
      <p className="muted center small">Don't have an account? <Link to="/signup" className="lav">Sign Up</Link></p>
    </form>
  )
}