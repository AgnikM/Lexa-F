import { useState } from 'react'
import { useNavigate, Link, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import toast from 'react-hot-toast'
import MobileNav from '../components/MobileNav'

const sidebarItems = [
  { icon: 'search_check', label: 'Analysis', path: '/analysis' },
  { icon: 'grid_view', label: 'Dashboard', path: '/dashboard' },
  { icon: 'description', label: 'Reports', path: '/report' },
  { icon: 'settings', label: 'Settings', path: '/profile' },
]

const scanHistory = [
  { name: 'Deep Core Probe #822', hash: 'SHA-256: 0x93F...A2', date: 'Oct 24, 14:02', status: '99.8% Nominal', statusStyle: 'bg-green-50 text-green-700', dotColor: 'bg-on-tertiary-container' },
  { name: 'Network Perimeter Audit', hash: 'SHA-256: 0x11B...9D', date: 'Oct 22, 09:45', status: 'Anomaly Detected', statusStyle: 'bg-error-container text-on-error-container', dotColor: 'bg-error' },
  { name: 'Neural Sync Verification', hash: 'SHA-256: 0xCC4...01', date: 'Oct 21, 23:12', status: 'Secure', statusStyle: 'bg-green-50 text-green-700', dotColor: 'bg-on-tertiary-container' },
]

export default function Profile() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [name, setName] = useState(user?.name || 'Alexander Vance')
  const [email, setEmail] = useState(user?.email || 'vance@lexa-systems.io')
  const [bio, setBio] = useState('Lead Security Architect specializing in neural threat detection and autonomous system verification.')
  const [alertsOn, setAlertsOn] = useState(true)
  const [reportsOn, setReportsOn] = useState(false)

  const isActive = (path) => {
    if (path === '/report') return location.pathname.startsWith('/report')
    return location.pathname === path
  }

  const handleSave = () => {
    toast.success('Profile Updated')
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
    toast.success('Disconnected')
  }

  return (
    <div className="bg-surface text-on-surface min-h-screen">
      {/* TopAppBar */}
      <header className="bg-slate-50/80 backdrop-blur-xl shadow-sm sticky top-0 z-50">
        <div className="flex justify-between items-center w-full px-6 py-4 max-w-screen-2xl mx-auto">
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-[#0B1C2C]">security</span>
            <Link to="/home" className="text-2xl font-bold tracking-tighter text-[#0B1C2C]">LEXA</Link>
          </div>
          <nav className="hidden md:flex gap-8 items-center font-sans tracking-tight font-semibold">
            <Link to="/analysis" className="text-slate-500 hover:text-[#0B1C2C] transition-all duration-300">Analysis</Link>
            <Link to="/dashboard" className="text-slate-500 hover:text-[#0B1C2C] transition-all duration-300">Dashboard</Link>
            <Link to="/report" className="text-slate-500 hover:text-[#0B1C2C] transition-all duration-300">Reports</Link>
            <span className="text-[#0B1C2C] font-bold border-b-2 border-[#0B1C2C] cursor-default">Settings</span>
          </nav>
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/analysis')} className="bg-primary-container text-white px-6 py-2 rounded-xl text-sm font-semibold active:scale-95 transition-transform hover:opacity-90">
              Start Analysis
            </button>
            <button onClick={handleLogout} className="text-slate-500 hover:text-error transition-colors p-2" title="Logout">
              <span className="material-symbols-outlined">logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex max-w-screen-2xl mx-auto">
        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col gap-2 p-4 min-h-[calc(100vh-80px)] w-64 sticky top-20 bg-slate-100">
          <div className="px-4 py-6">
            <h2 className="font-sans text-sm uppercase tracking-widest font-black text-[#0B1C2C]">LEXA ARCHIVE</h2>
          </div>
          <div className="flex flex-col gap-1">
            {sidebarItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={
                  isActive(item.path)
                    ? 'bg-white text-[#0B1C2C] rounded-lg mx-2 px-4 py-3 flex items-center gap-3 transition-colors duration-200'
                    : 'text-slate-500 px-4 py-3 flex items-center gap-3 hover:bg-slate-200/50 transition-colors duration-200'
                }
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                <span className="font-sans text-sm uppercase tracking-widest font-medium">{item.label}</span>
              </Link>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 md:p-12 lg:p-16 overflow-hidden">
          <div className="max-w-5xl mx-auto space-y-16">
            {/* Page Header */}
            <header className="space-y-2">
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-on-primary-fixed">Account &amp; Security</h1>
              <p className="text-on-surface-variant text-lg max-w-2xl">Manage your architectural identity, security credentials, and system interaction preferences within the LEXA environment.</p>
            </header>

            {/* Profile Section */}
            <section className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-8 bg-surface-container-lowest rounded-xl p-8 transition-all duration-300">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="relative group">
                    <div className="w-32 h-32 rounded-full overflow-hidden bg-surface-container-high ring-4 ring-surface-container-low flex items-center justify-center">
                      <span className="material-symbols-outlined text-on-surface-variant" style={{ fontSize: '64px' }}>account_circle</span>
                    </div>
                    <button className="absolute bottom-0 right-0 bg-primary-container text-white p-2 rounded-full shadow-lg hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-sm">edit</span>
                    </button>
                  </div>
                  <div className="flex-1 space-y-6 w-full">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Full Name</label>
                        <input className="w-full bg-surface-container-high border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-tertiary-container focus:bg-surface-container-lowest transition-all" type="text" value={name} onChange={(e) => setName(e.target.value)} />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Email Address</label>
                        <input className="w-full bg-surface-container-high border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-tertiary-container focus:bg-surface-container-lowest transition-all" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Professional Bio</label>
                      <textarea className="w-full bg-surface-container-high border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-tertiary-container focus:bg-surface-container-lowest transition-all" rows="2" value={bio} onChange={(e) => setBio(e.target.value)} />
                    </div>
                    <button onClick={handleSave} className="bg-primary-container text-white px-6 py-3 rounded-xl font-semibold active:scale-95 transition-all">Save Changes</button>
                  </div>
                </div>
              </div>
              <div className="md:col-span-4 bg-primary-container text-white rounded-xl p-8 flex flex-col justify-between">
                <div>
                  <span className="material-symbols-outlined text-4xl mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
                  <h3 className="text-xl font-bold tracking-tight mb-2">Security Status: Elite</h3>
                  <p className="text-on-primary-container text-sm leading-relaxed">Your account is secured with multi-factor biometric authentication and RSA-4096 encryption.</p>
                </div>
                <button className="w-full bg-white text-primary-container font-bold py-3 rounded-xl mt-6 hover:bg-surface transition-colors">
                  Upgrade Security
                </button>
              </div>
            </section>

            {/* API & Security Configuration */}
            <section className="space-y-8 pt-8">
              <h2 className="text-3xl font-bold tracking-tight text-on-primary-fixed">System Governance</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* API Key Management */}
                <div className="bg-surface-container-low rounded-xl p-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-on-primary-fixed">key</span>
                      <h3 className="font-bold text-xl">API Architecture</h3>
                    </div>
                    <span className="text-[10px] bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded-full font-bold uppercase tracking-widest">Active</span>
                  </div>
                  <p className="text-sm text-on-surface-variant">Interface with the LEXA core engine via our secure RESTful endpoint. Do not share your private key.</p>
                  <div className="relative group">
                    <div className="bg-surface-container-lowest rounded-xl p-4 flex items-center justify-between border border-transparent group-hover:border-outline-variant/15 transition-all">
                      <code className="text-sm font-mono text-on-primary-fixed overflow-hidden whitespace-nowrap">lx_live_•••••••••••••••••••••••••••••••••••••</code>
                      <div className="flex gap-2">
                        <button className="p-2 hover:bg-surface-container-high rounded-lg transition-colors" onClick={() => { navigator.clipboard.writeText('lx_live_demo_key_12345'); toast.success('Copied!') }}>
                          <span className="material-symbols-outlined text-sm">content_copy</span>
                        </button>
                        <button className="p-2 hover:bg-surface-container-high rounded-lg transition-colors">
                          <span className="material-symbols-outlined text-sm">visibility</span>
                        </button>
                      </div>
                    </div>
                  </div>
                  <button className="text-sm font-bold underline underline-offset-4 decoration-2 hover:text-on-tertiary-container transition-colors">Regenerate Master Key</button>
                </div>

                {/* Notification Preferences */}
                <div className="bg-surface-container-low rounded-xl p-8 space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-on-primary-fixed">notifications_active</span>
                    <h3 className="font-bold text-xl">Pulse Controls</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl">
                      <div>
                        <p className="font-semibold text-sm">Critical Alerts</p>
                        <p className="text-[11px] text-on-surface-variant uppercase tracking-tighter">Immediate threat detection</p>
                      </div>
                      <button onClick={() => setAlertsOn(!alertsOn)} className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${alertsOn ? 'bg-primary-container' : 'bg-outline-variant/30'}`}>
                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${alertsOn ? 'right-1' : 'left-1'}`}></div>
                      </button>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl">
                      <div>
                        <p className="font-semibold text-sm">System Reports</p>
                        <p className="text-[11px] text-on-surface-variant uppercase tracking-tighter">Weekly architectural audits</p>
                      </div>
                      <button onClick={() => setReportsOn(!reportsOn)} className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${reportsOn ? 'bg-primary-container' : 'bg-outline-variant/30'}`}>
                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${reportsOn ? 'right-1' : 'left-1'}`}></div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Support & Contact Section */}
            <section className="space-y-8 pt-8">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tight text-on-primary-fixed">Support &amp; Contact</h2>
                <p className="text-on-surface-variant text-lg max-w-2xl">Need assistance with your Lexa environment? Our team is available for architectural and technical support.</p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Contact Cards */}
                <div className="lg:col-span-5 space-y-4">
                  {[
                    { icon: 'support_agent', title: 'Technical Support', info: 'support@lexasystems.io' },
                    { icon: 'mail', title: 'General Inquiries', info: 'hello@lexasystems.io' },
                  ].map((item, i) => (
                    <div key={i} className="bg-surface-container-low p-6 rounded-xl border border-transparent hover:border-outline-variant/20 transition-all flex items-center gap-4 group">
                      <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm">
                        <span className="material-symbols-outlined text-on-primary-fixed">{item.icon}</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-sm">{item.title}</h4>
                        <p className="text-sm text-on-surface-variant font-mono">{item.info}</p>
                      </div>
                    </div>
                  ))}
                  <div className="bg-surface-container-low p-6 rounded-xl border border-transparent hover:border-outline-variant/20 transition-all flex items-center gap-4 group">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm">
                      <span className="material-symbols-outlined text-on-primary-fixed">chat</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">Live Chat</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Average wait: 2 mins</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact Form */}
                <div className="lg:col-span-7 bg-surface-container-low rounded-xl p-8 space-y-6">
                  <h3 className="font-bold text-xl">Send a Message</h3>
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Subject</label>
                      <input className="w-full bg-surface-container-lowest border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-on-primary-fixed-variant transition-all" placeholder="Brief overview of your inquiry" type="text" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Message</label>
                      <textarea className="w-full bg-surface-container-lowest border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-on-primary-fixed-variant transition-all" placeholder="How can our architects help you today?" rows="4" />
                    </div>
                    <button onClick={() => toast.success('Message sent!')} className="bg-primary-container text-white w-full py-4 rounded-xl font-bold hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                      <span>Send Inquiry</span>
                      <span className="material-symbols-outlined text-sm">send</span>
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Scan History */}
            <section className="space-y-8 pt-8 pb-12">
              <div className="flex items-end justify-between">
                <h2 className="text-3xl font-bold tracking-tight text-on-primary-fixed">Operational History</h2>
                <button className="text-sm font-semibold text-on-surface-variant hover:text-on-surface transition-colors flex items-center gap-1">
                  Export Logs <span className="material-symbols-outlined text-sm">download</span>
                </button>
              </div>
              <div className="bg-surface-container-lowest rounded-xl overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-container-low">
                      <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-on-surface-variant">Objective</th>
                      <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-on-surface-variant hidden md:table-cell">Signature</th>
                      <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-on-surface-variant hidden sm:table-cell">Timestamp</th>
                      <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-on-surface-variant">Stability</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container">
                    {scanHistory.map((scan, i) => (
                      <tr key={i} className="hover:bg-surface-container-low transition-colors duration-300">
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-3">
                            <div className={`w-2 h-2 rounded-full ${scan.dotColor}`}></div>
                            <span className="font-semibold text-sm">{scan.name}</span>
                          </div>
                        </td>
                        <td className="px-8 py-6 font-mono text-xs text-on-surface-variant hidden md:table-cell">{scan.hash}</td>
                        <td className="px-8 py-6 text-sm hidden sm:table-cell">{scan.date}</td>
                        <td className="px-8 py-6">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold ${scan.statusStyle} uppercase tracking-widest`}>{scan.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200/30 w-full py-12 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-on-surface font-bold tracking-widest text-sm">LEXA SYSTEMS</span>
            <span className="text-slate-500 text-[10px] font-sans tracking-tighter opacity-70">© 2024 ALL RIGHTS RESERVED.</span>
          </div>
          <div className="flex gap-8 items-center">
            <a className="font-sans text-xs tracking-tighter opacity-70 text-slate-500 hover:text-slate-800 transition-opacity" href="#">Privacy</a>
            <a className="font-sans text-xs tracking-tighter opacity-70 text-slate-500 hover:text-slate-800 transition-opacity" href="#">Terms</a>
            <a className="font-sans text-xs tracking-tighter opacity-70 text-slate-500 hover:text-slate-800 transition-opacity" href="#">Security</a>
            <a className="font-sans text-xs tracking-tighter opacity-70 text-slate-500 hover:text-slate-800 transition-opacity" href="#">Status</a>
          </div>
        </div>
      </footer>

      <MobileNav />
    </div>
  )
}
