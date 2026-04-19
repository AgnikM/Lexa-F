import { Link, useLocation } from 'react-router-dom'

const navItems = [
  { icon: 'radar', label: 'Scan', path: '/analysis' },
  { icon: 'analytics', label: 'Data', path: '/dashboard' },
  { icon: 'article', label: 'Reports', path: '/report' },
  { icon: 'account_circle', label: 'Profile', path: '/profile' },
]

export default function MobileNav() {
  const location = useLocation()

  const isActive = (path) => {
    if (path === '/report') return location.pathname.startsWith('/report')
    return location.pathname === path
  }

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pt-3 pb-8 bg-white/90 backdrop-blur-lg border-t border-slate-100 z-50 rounded-t-3xl shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
      {navItems.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className={
            isActive(item.path)
              ? 'flex flex-col items-center justify-center text-[#0B1C2C] font-bold bg-slate-100 rounded-2xl px-4 py-1 scale-105 transition-all duration-200 ease-out'
              : 'flex flex-col items-center justify-center text-slate-400 transition-all duration-200 ease-out'
          }
        >
          <span
            className="material-symbols-outlined"
            style={isActive(item.path) ? { fontVariationSettings: "'FILL' 1" } : {}}
          >
            {item.icon}
          </span>
          <span className="text-[10px] font-medium tracking-normal mt-1">{item.label}</span>
        </Link>
      ))}
    </nav>
  )
}
