import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Navbar({ variant = 'default' }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { logout } = useAuth()

  const isActive = (path) => {
    if (path === '/report') return location.pathname.startsWith('/report')
    return location.pathname === path
  }

  const navLinks = [
    { label: 'Analysis', path: '/analysis' },
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Reports', path: '/report' },
    { label: 'Settings', path: '/profile' },
  ]

  // Minimal nav for login page
  if (variant === 'login') {
    return (
      <header className="top-0 z-50 bg-slate-50/80 backdrop-blur-xl transition-all duration-300">
        <div className="flex justify-between items-center w-full px-6 py-8 max-w-screen-2xl mx-auto">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold tracking-tighter text-[#0B1C2C]">LEXA</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a className="text-xs font-medium uppercase tracking-widest text-slate-500 hover:text-[#0B1C2C] transition-colors" href="#">Documentation</a>
            <a className="text-xs font-medium uppercase tracking-widest text-slate-500 hover:text-[#0B1C2C] transition-colors" href="#">System Status</a>
          </div>
        </div>
      </header>
    )
  }

  // Home page nav variant
  if (variant === 'home') {
    return (
      <header className="bg-slate-50/80 backdrop-blur-xl shadow-sm fixed top-0 w-full z-50">
        <nav className="flex justify-between items-center w-full px-6 py-4 max-w-screen-2xl mx-auto">
          <div className="flex items-center gap-8">
            <Link to="/home" className="text-2xl font-bold tracking-tighter text-[#0B1C2C]">LEXA</Link>
            <div className="hidden md:flex gap-6 font-sans tracking-tight font-semibold">
              <Link to="/analysis" className={isActive('/analysis') ? 'text-[#0B1C2C] font-bold border-b-2 border-[#0B1C2C]' : 'text-slate-500 hover:text-[#0B1C2C] transition-all duration-300'}>Analysis</Link>
              <Link to="/dashboard" className={isActive('/dashboard') ? 'text-[#0B1C2C] font-bold border-b-2 border-[#0B1C2C]' : 'text-slate-500 hover:text-[#0B1C2C] transition-all duration-300'}>Dashboard</Link>
              <Link to="/report" className={isActive('/report') ? 'text-[#0B1C2C] font-bold border-b-2 border-[#0B1C2C]' : 'text-slate-500 hover:text-[#0B1C2C] transition-all duration-300'}>Reports</Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="material-symbols-outlined text-[#0B1C2C] p-2 hover:bg-slate-100 rounded-full transition-transform active:scale-95" onClick={() => navigate('/profile')}>security</button>
            <button onClick={() => navigate('/analysis')} className="bg-primary-container text-on-primary-container px-5 py-2 rounded-xl text-sm font-bold tracking-tight active:scale-95 transition-transform hover:bg-black hover:text-white">Start Analysis</button>
          </div>
        </nav>
      </header>
    )
  }

  // Default nav for inner pages
  return (
    <header className="bg-slate-50/80 backdrop-blur-xl shadow-sm fixed top-0 w-full z-50">
      <div className="flex justify-between items-center w-full px-6 py-4 max-w-screen-2xl mx-auto">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-[#0B1C2C]">security</span>
          <Link to="/home" className="text-2xl font-bold tracking-tighter text-[#0B1C2C]">LEXA</Link>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={
                isActive(link.path)
                  ? 'text-[#0B1C2C] font-bold border-b-2 border-[#0B1C2C] font-sans tracking-tight'
                  : 'text-slate-500 hover:text-[#0B1C2C] font-sans tracking-tight transition-all duration-300'
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/analysis')}
            className="bg-primary-container text-white px-6 py-2 rounded-xl font-semibold active:scale-95 transition-transform"
          >
            Start Analysis
          </button>
        </div>
      </div>
    </header>
  )
}
