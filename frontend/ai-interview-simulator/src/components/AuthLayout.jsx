import { Link, Outlet } from 'react-router-dom'

export default function AuthLayout() {
  return (
    <div className="auth-page">
      <header className="topnav">
        <Link to="/" className="brand">AI Interview <span>Simulator</span></Link>
        <nav className="navlinks">
          <Link to="/">Home</Link>
          <Link to="/#features">Features</Link>
          <Link to="/#about">About</Link>
          <Link to="/login" className="btn btn-outline small">Login</Link>
        </nav>
      </header>
      <main className="auth-main"><Outlet /></main>
      <footer className="footer">© 2026 AI Interview Simulator | Practice. Improve. Succeed.</footer>
    </div>
  )
}