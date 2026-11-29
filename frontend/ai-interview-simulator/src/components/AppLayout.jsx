import { NavLink, Outlet, useNavigate } from 'react-router-dom'

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/interview', label: 'Start Interview' },
  { to: '/reports', label: 'My Reports' },
  { to: '/profile', label: 'Profile' },
]

export default function AppLayout() {
  const navigate = useNavigate()
  return (
    <div className="app">
      <nav className="sidebar">
        <div className="side-brand">AI Interview <span>Simulator</span></div>
        {links.map(l => (
          <NavLink key={l.to} to={l.to} className={({ isActive }) => 'side-link' + (isActive ? ' active' : '')}>
            {l.label}
          </NavLink>
        ))}
        <button className="side-link logout" onClick={() => navigate('/login')}>Logout</button>
      </nav>
      <main className="main"><Outlet /></main>
    </div>
  )
}