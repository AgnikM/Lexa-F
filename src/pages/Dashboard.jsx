import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import Footer from '../components/Footer'
import MobileNav from '../components/MobileNav'

const weeklyData = [
  { day: 'Mon', threats: 12 },
  { day: 'Tue', threats: 8 },
  { day: 'Wed', threats: 22 },
  { day: 'Thu', threats: 15 },
  { day: 'Fri', threats: 30 },
  { day: 'Sat', threats: 5 },
  { day: 'Sun', threats: 3 },
]

const scanHistory = [
  { name: 'Primary DB Cluster', type: 'Deep Vulnerability Scan', icon: 'dns', risk: 'LOW', riskStyle: 'bg-surface-container-high text-on-surface', time: '2024.05.12 14:22:10', status: 'COMPLETED', statusColor: 'text-on-tertiary-container', dotColor: 'bg-on-tertiary-container' },
  { name: 'External Gateway 02', type: 'Intrusion Detection', icon: 'hub', risk: 'CRITICAL', riskStyle: 'bg-error-container text-on-error-container', time: '2024.05.12 13:45:04', status: 'ACTION REQ.', statusColor: 'text-error', dotColor: 'bg-error' },
  { name: 'S3 Asset Storage', type: 'Permission Audit', icon: 'cloud', risk: 'MEDIUM', riskStyle: 'bg-secondary-container text-on-secondary-container', time: '2024.05.12 12:10:55', status: 'COMPLETED', statusColor: 'text-on-tertiary-container', dotColor: 'bg-on-tertiary-container' },
]

export default function Dashboard() {
  const navigate = useNavigate()
  const [stats, setStats] = useState({
    totalScans: 0,
    threats: 0,
    safePercent: '0%',
    riskTrend: 'Low',
  })

  return (
    <div className="bg-surface text-on-background min-h-screen">
      {/* Top AppBar */}
      <header className="fixed top-0 z-50 w-full bg-slate-50/80 backdrop-blur-xl shadow-sm lg:pl-64">
        <div className="flex justify-between items-center w-full px-6 py-4 max-w-screen-2xl mx-auto">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[#0B1C2C]">security</span>
            <span className="text-2xl font-bold tracking-tighter text-[#0B1C2C]">LEXA</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-8">
              <span className="text-[#0B1C2C] font-bold border-b-2 border-[#0B1C2C] font-sans tracking-tight cursor-default">Analytics</span>
              <button onClick={() => navigate('/analysis')} className="text-slate-500 hover:text-[#0B1C2C] transition-all duration-300 font-sans tracking-tight">Analysis</button>
              <button onClick={() => navigate('/profile')} className="text-slate-500 hover:text-[#0B1C2C] transition-all duration-300 font-sans tracking-tight">Settings</button>
            </div>
            <button onClick={() => navigate('/analysis')} className="bg-primary-container text-white active:scale-95 transition-transform px-6 py-2 rounded-xl font-sans tracking-tight font-semibold">
              Start Analysis
            </button>
          </div>
        </div>
      </header>

      <Sidebar />

      {/* Main Canvas */}
      <main className="pt-24 pb-24 lg:pb-12 lg:pl-64 px-6 max-w-screen-2xl mx-auto">
        {/* Dashboard Header */}
        <div className="mt-12 mb-10">
          <h2 className="text-4xl font-bold tracking-tight text-primary-container mb-2">Operational Intelligence</h2>
          <p className="text-on-surface-variant text-lg">System-wide performance and vulnerability metrics for current cycle.</p>
        </div>

        {/* Top Summary Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Total Scans */}
          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0px_20px_40px_rgba(11,28,44,0.06)] relative overflow-hidden group">
            <div className="relative z-10">
              <p className="font-medium text-on-surface-variant uppercase tracking-widest mb-4 text-xs">Total Scans</p>
              <p className="text-5xl font-black tracking-tighter text-primary-container mb-2">{stats.totalScans}</p>
              <div className="flex items-center gap-2 text-on-tertiary-container font-semibold"><span className="text-on-surface-variant font-normal italic text-sm">No data available</span></div>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 transition-transform duration-500">
              <span className="material-symbols-outlined" style={{ fontSize: '120px' }}>radar</span>
            </div>
          </div>

          {/* Threats Detected */}
          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0px_20px_40px_rgba(11,28,44,0.06)] relative overflow-hidden group">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-error"></div>
            <div className="relative z-10">
              <p className="font-medium text-on-surface-variant uppercase tracking-widest mb-4 text-xs">Threats Detected</p>
              <p className="text-5xl font-black tracking-tighter text-error mb-2">{stats.threats}</p>
              <div className="flex items-center gap-2 font-semibold text-on-tertiary-container text-sm">
                <span className="material-symbols-outlined text-sm">check_circle</span>
                <span>No threats found</span>
              </div>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 transition-transform duration-500">
              <span className="material-symbols-outlined" style={{ fontSize: '120px' }}>security_update_warning</span>
            </div>
          </div>

          {/* Safe Results */}
          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0px_20px_40px_rgba(11,28,44,0.06)] relative overflow-hidden group">
            <div className="relative z-10">
              <p className="font-medium text-on-surface-variant uppercase tracking-widest mb-4 text-xs">Safe Results</p>
              <p className="text-5xl font-black tracking-tighter text-primary-container mb-2">{stats.safePercent}</p>
              <div className="flex items-center gap-2 text-on-tertiary-container font-semibold text-sm">
                <span className="material-symbols-outlined text-sm">pending</span>
                <span>Awaiting data</span>
              </div>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 transition-transform duration-500">
              <span className="material-symbols-outlined" style={{ fontSize: '120px' }}>check_circle</span>
            </div>
          </div>

          {/* Risk Trends */}
          <div className="bg-primary-container p-6 rounded-xl shadow-[0px_20px_40px_rgba(11,28,44,0.06)] relative overflow-hidden group">
            <div className="relative z-10">
              <p className="font-medium text-on-primary-container uppercase tracking-widest mb-4 text-xs">Risk Trends</p>
              <p className="text-5xl font-black tracking-tighter text-white mb-2">{stats.riskTrend}</p>
              <div className="flex items-center gap-2 text-on-primary-container font-semibold text-sm">
                <span className="material-symbols-outlined text-sm">horizontal_rule</span>
                <span>No active trend</span>
              </div>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
              <span className="material-symbols-outlined text-white" style={{ fontSize: '120px' }}>analytics</span>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Weekly Threat Detection Chart */}
          <div className="lg:col-span-2 bg-surface-container-lowest p-8 rounded-xl shadow-[0px_20px_40px_rgba(11,28,44,0.06)]">
            <div className="flex justify-between items-start mb-12">
              <div>
                <h3 className="text-2xl font-bold tracking-tight text-primary-container">Weekly Threat Detection</h3>
                <p className="text-on-surface-variant">Real-time attack vector correlation</p>
              </div>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
                  <XAxis dataKey="day" tick={{ fontSize: 10, fontWeight: 700, fill: '#44474c', textTransform: 'uppercase' }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{ background: '#0c1d2d', border: 'none', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                    cursor={{ fill: 'rgba(50, 128, 249, 0.08)' }}
                  />
                  <Bar dataKey="threats" fill="#0c1d2d" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="bg-surface-container-lowest p-8 rounded-xl shadow-[0px_20px_40px_rgba(11,28,44,0.06)] flex flex-col">
            <h3 className="text-2xl font-bold tracking-tight text-primary-container mb-8">Asset Breakdown</h3>
            <div className="flex-1 flex flex-col gap-6">
              {[
                { label: 'Cloud Infrastructure', value: 64, color: 'bg-primary-container' },
                { label: 'Endpoint Nodes', value: 22, color: 'bg-on-tertiary-container' },
                { label: 'External APIs', value: 14, color: 'bg-on-primary-container' },
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-sm font-medium">
                    <span className="text-on-surface-variant">{item.label}</span>
                    <span className="text-primary-container">{item.value}%</span>
                  </div>
                  <div className="h-2 w-full bg-surface-container-low rounded-full overflow-hidden">
                    <div className={`h-full ${item.color} transition-all duration-700`} style={{ width: `${item.value}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-8 border-t border-surface-container-high">
              <button className="w-full text-center py-2 text-sm font-bold text-primary-container hover:underline transition-all">Download Detailed PDF</button>
            </div>
          </div>
        </div>

        {/* Recent Activity Table */}
        <div className="bg-surface-container-lowest rounded-xl shadow-[0px_20px_40px_rgba(11,28,44,0.06)] overflow-hidden">
          <div className="px-8 py-6 border-b border-surface-container-high flex justify-between items-center">
            <h3 className="text-xl font-bold tracking-tight text-primary-container">Recent Scan Activity</h3>
            <span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary transition-colors">filter_list</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-surface-container-low">
                  <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant tracking-widest uppercase">Target / Scan Type</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant tracking-widest uppercase">Risk Level</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant tracking-widest uppercase">Timestamp</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant tracking-widest uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-high">
                {scanHistory.map((scan, i) => (
                  <tr key={i} className="hover:bg-surface-container-low transition-colors duration-300">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center">
                          <span className="material-symbols-outlined text-primary-container">{scan.icon}</span>
                        </div>
                        <div>
                          <p className="font-bold text-primary-container">{scan.name}</p>
                          <p className="text-xs text-on-surface-variant">{scan.type}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`px-3 py-1 ${scan.riskStyle} text-xs font-bold rounded-full`}>{scan.risk}</span>
                    </td>
                    <td className="px-8 py-5 text-sm text-on-surface-variant">{scan.time}</td>
                    <td className="px-8 py-5">
                      <div className={`flex items-center gap-2 ${scan.statusColor} font-bold text-xs`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${scan.dotColor}`}></span>
                        {scan.status}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 px-8 bg-slate-50 border-t border-slate-200/30 lg:pl-64">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="font-bold tracking-widest text-[#0B1C2C]">LEXA SYSTEMS</span>
            <p className="font-sans text-xs tracking-tighter opacity-70 text-slate-900 uppercase">© 2024 LEXA SYSTEMS. ALL RIGHTS RESERVED.</p>
          </div>
          <div className="flex gap-8">
            <a className="text-slate-500 hover:text-slate-800 hover:opacity-100 transition-opacity font-sans text-xs tracking-tighter" href="#">Privacy</a>
            <a className="text-slate-500 hover:text-slate-800 hover:opacity-100 transition-opacity font-sans text-xs tracking-tighter" href="#">Terms</a>
            <a className="text-slate-500 hover:text-slate-800 hover:opacity-100 transition-opacity font-sans text-xs tracking-tighter" href="#">Security</a>
            <a className="text-slate-500 hover:text-slate-800 hover:opacity-100 transition-opacity font-sans text-xs tracking-tighter" href="#">Status</a>
          </div>
        </div>
      </footer>

      <MobileNav />
    </div>
  )
}
