import { Link, useLocation } from 'react-router-dom'

const navItems = [
  { icon: 'search_check', label: 'Analysis', path: '/analysis' },
  { icon: 'grid_view', label: 'Dashboard', path: '/dashboard' },
  { icon: 'description', label: 'Reports', path: '/report' },
  { icon: 'settings', label: 'Settings', path: '/profile' },
]

export default function Sidebar() {
  const location = useLocation()

  const isActive = (path) => {
    if (path === '/report') return location.pathname.startsWith('/report')
    return location.pathname === path
  }

  return (
    <aside className="hidden lg:flex flex-col gap-2 p-4 h-screen w-64 fixed left-0 top-0 bg-slate-100 z-40">
      <div className="mb-12 px-4 py-6">
        <h1 className="text-xl font-black tracking-tighter text-[#0B1C2C]">LEXA ARCHIVE</h1>
      </div>
      <nav className="flex-1 flex flex-col gap-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={
              isActive(item.path)
                ? 'bg-white text-[#0B1C2C] rounded-lg mx-2 px-4 py-3 flex items-center gap-3 font-sans text-sm uppercase tracking-widest font-medium transition-colors duration-200'
                : 'text-slate-500 px-4 py-3 flex items-center gap-3 font-sans text-sm uppercase tracking-widest font-medium transition-colors duration-200 hover:bg-slate-200/50'
            }
          >
            <span
              className="material-symbols-outlined"
              style={isActive(item.path) ? { fontVariationSettings: "'FILL' 1" } : {}}
            >
              {item.icon}
            </span>
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  )
}
