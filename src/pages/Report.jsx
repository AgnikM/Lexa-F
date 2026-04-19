import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import MobileNav from '../components/MobileNav'
import { analysisAPI } from '../services/api'
import Loader from '../components/Loader'

// Demo data used when no real report is available
const demoReport = {
  id: '882-LX-2024',
  riskScore: 84,
  aiNarrative: '"The pattern matches a known lateral movement vector signature. While individual events appeared benign, the temporal alignment of the kernel unauthorized access attempts suggests a coordinated privilege escalation attack."',
  confidence: '99.4%',
  model: 'LEXA-L4v2',
  threats: [
    { title: 'Unauthorized Kernel Hooking', severity: 'Critical', severityStyle: 'bg-error-container text-on-error-container', borderColor: 'bg-error', desc: 'Detected 12 attempts to hook system calls within the last 30 seconds. Path: /usr/lib/x86_64-linux-gnu/systemd', meta: ['Source: 192.168.1.104', 'Target: PID 1024'] },
    { title: 'Encrypted Outbound Tunnel', severity: 'Critical', severityStyle: 'bg-error-container text-on-error-container', borderColor: 'bg-on-error-container', desc: 'Active SSH tunnel established to unknown external node. High entropy traffic pattern consistent with data exfiltration.', meta: ['Data: 1.4 GB', 'Protocol: TCP/443'] },
    { title: 'Anomalous File Permission Change', severity: 'Moderate', severityStyle: 'bg-secondary-container text-on-secondary-container', borderColor: 'bg-secondary', desc: 'Bulk chmod operations detected in /etc/ shadow file directory by a non-root user account.', meta: ['User: guest_88', 'Event: 04:22:11'] },
  ],
  remediations: [
    { step: 1, title: 'Isolate Host Alpha-9', desc: 'Disconnect the affected node from the primary subnet to prevent further lateral spread. Trigger Air-Gap protocol immediately.' },
    { step: 2, title: 'Revoke Shared Credentials', desc: 'Automated reset of all administrative passwords and session tokens currently associated with the affected segment.' },
    { step: 3, title: 'Initiate Forensic Dump', desc: 'Preserve volatile memory state (RAM) and capture network logs for the preceding 6 hours for detailed investigation.' },
  ],
}

export default function Report() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadReport()
  }, [id])

  const loadReport = async () => {
    setLoading(true)

    // Check sessionStorage for analysis results
    const stored = sessionStorage.getItem(`report_${id}`)
    if (stored) {
      const data = JSON.parse(stored)
      setReport({
        ...demoReport,
        id: data.id || id,
        riskScore: Math.round((data.severity_score || 7.5) * 10),
        threat_type: data.threat_type || 'unknown',
        confidence: ((data.confidence || 0.85) * 100).toFixed(1) + '%',
        raw_input: data.raw_input,
        processing_ms: data.processing_ms,
      })
      setLoading(false)
      return
    }

    // Try fetching from backend
    try {
      const res = await analysisAPI.getReport(id)
      if (res.data) {
        setReport({
          ...demoReport,
          ...res.data,
          riskScore: Math.round((res.data.severity_score || 7.5) * 10),
        })
      }
    } catch {
      // Fallback to demo
      setReport(demoReport)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <Loader fullScreen />
  if (!report) return null

  const scorePercent = report.riskScore / 100
  const circumference = 2 * Math.PI * 88
  const dashOffset = circumference * (1 - scorePercent)

  return (
    <div className="bg-surface text-on-surface min-h-screen">
      <Navbar />

      <main className="pt-24 pb-32 max-w-7xl mx-auto px-6">
        {/* Report Header */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-on-surface-variant">
              <span className="material-symbols-outlined text-sm">description</span>
              <span className="text-xs font-bold tracking-[0.2em] uppercase">Security Audit Log • ID: {report.id}</span>
            </div>
            <h1 className="text-5xl font-black tracking-tight text-on-primary-fixed">Detailed Analysis Report</h1>
            <p className="text-on-surface-variant max-w-2xl text-lg leading-relaxed">
              This document provides an exhaustive forensic breakdown of the system state detected during the automated scan cycle. All values are validated against the Lexa Archive baseline.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-5 py-3 rounded-xl bg-surface-container-high text-on-primary-fixed font-semibold transition-all hover:bg-surface-container-highest">
              <span className="material-symbols-outlined">share</span>
              Share link
            </button>
            <button className="flex items-center gap-2 px-5 py-3 rounded-xl bg-primary-container text-white font-semibold transition-all hover:opacity-90">
              <span className="material-symbols-outlined">download</span>
              Download PDF
            </button>
          </div>
        </div>

        {/* Bento Grid Analysis Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Risk Score Card */}
          <div className="md:col-span-4 bg-surface-container-lowest rounded-xl p-8 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8">
              <span className="material-symbols-outlined text-error opacity-20" style={{ fontSize: '80px', fontVariationSettings: "'FILL' 1" }}>warning</span>
            </div>
            <div>
              <h3 className="text-on-surface-variant text-xs font-bold tracking-[0.2em] uppercase mb-12">Composite Risk Score</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-8xl font-black tracking-tighter text-on-error-container">{report.riskScore}</span>
                <span className="text-3xl font-bold text-on-surface-variant opacity-50">/ 100</span>
              </div>
            </div>
            <div className="mt-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-2 flex-1 bg-surface-container rounded-full overflow-hidden">
                  <div className="h-full bg-error transition-all duration-1000" style={{ width: `${report.riskScore}%` }}></div>
                </div>
              </div>
              <p className="text-error font-bold flex items-center gap-2">
                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>priority_high</span>
                CRITICAL THREAT LEVEL DETECTED
              </p>
            </div>
          </div>

          {/* AI Explanation */}
          <div className="md:col-span-8 bg-primary-container text-white rounded-xl p-10 relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <span className="material-symbols-outlined text-tertiary-fixed">psychology</span>
                <h3 className="text-tertiary-fixed text-xs font-bold tracking-[0.2em] uppercase">AI Narrative Analysis</h3>
              </div>
              <p className="text-2xl font-light leading-snug mb-8 text-slate-100">
                {report.aiNarrative}
              </p>
              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
                <div>
                  <span className="block text-slate-400 text-[10px] uppercase font-bold tracking-widest mb-1">Confidence Factor</span>
                  <span className="text-xl font-bold">{report.confidence} Precision</span>
                </div>
                <div>
                  <span className="block text-slate-400 text-[10px] uppercase font-bold tracking-widest mb-1">Intelligence Model</span>
                  <span className="text-xl font-bold">{report.model}</span>
                </div>
              </div>
            </div>
            <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-tertiary-container rounded-full blur-[100px] opacity-50"></div>
          </div>

          {/* Threat Indicators */}
          <div className="md:col-span-7 space-y-6">
            <h3 className="text-on-surface-variant text-xs font-bold tracking-[0.2em] uppercase px-2">Primary Threat Indicators</h3>
            {report.threats.map((threat, i) => (
              <div key={i} className="bg-surface-container-lowest rounded-xl p-6 flex gap-6 items-start transition-all hover:bg-surface-container-low group">
                <div className={`w-1 self-stretch ${threat.borderColor} rounded-full`}></div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-bold text-on-primary-fixed">{threat.title}</h4>
                    <span className={`${threat.severityStyle} px-3 py-1 rounded-full text-[10px] font-black uppercase`}>{threat.severity}</span>
                  </div>
                  <p className="text-on-surface-variant text-sm leading-relaxed mb-4">{threat.desc}</p>
                  <div className="flex gap-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                    {threat.meta.map((m, j) => (
                      <span key={j}>{m}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Remediation Actions */}
          <div className="md:col-span-5 bg-surface-container-low rounded-xl p-8">
            <div className="flex items-center gap-3 mb-8">
              <span className="material-symbols-outlined text-on-primary-fixed">verified_user</span>
              <h3 className="text-on-surface-variant text-xs font-bold tracking-[0.2em] uppercase">Protocol: Remediation</h3>
            </div>
            <div className="space-y-8">
              {report.remediations.map((item) => (
                <div key={item.step} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary-container text-white flex items-center justify-center font-bold text-sm shrink-0">{item.step}</div>
                  <div>
                    <h5 className="font-bold text-on-primary-fixed mb-2">{item.title}</h5>
                    <p className="text-on-surface-variant text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
              <button className="w-full mt-8 bg-on-error-container text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-lg shadow-error/20">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
                EXECUTE AUTOMATED QUARANTINE
              </button>
            </div>
          </div>

          {/* Visual Context Map */}
          <div className="md:col-span-12 h-96 rounded-xl relative overflow-hidden bg-surface-container-highest">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-container/20 to-surface-container-highest"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-12">
              <h3 className="text-on-primary-fixed text-xs font-bold tracking-[0.2em] uppercase mb-4">Traffic Topology Overview</h3>
              <div className="flex items-center gap-4 bg-white/60 backdrop-blur-md p-4 rounded-2xl border border-white/40">
                <div className="flex -space-x-3">
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-error flex items-center justify-center text-white font-bold text-xs">V</div>
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-800 flex items-center justify-center text-white font-bold text-xs">H1</div>
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-800 flex items-center justify-center text-white font-bold text-xs">H2</div>
                </div>
                <div className="text-left">
                  <span className="block font-bold text-sm text-on-primary-fixed">Impact Radius: 3 Nodes</span>
                  <span className="block text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">Subnet: EMEA-SEC-PROD</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200/30 py-12 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <span className="font-sans text-xs tracking-tighter opacity-70 text-slate-900">© 2024 LEXA SYSTEMS. ALL RIGHTS RESERVED.</span>
          <div className="flex gap-8">
            <a className="text-slate-500 hover:text-slate-800 text-xs tracking-tighter transition-opacity" href="#">Privacy</a>
            <a className="text-slate-500 hover:text-slate-800 text-xs tracking-tighter transition-opacity" href="#">Terms</a>
            <a className="text-slate-500 hover:text-slate-800 text-xs tracking-tighter transition-opacity" href="#">Security</a>
            <a className="text-slate-500 hover:text-slate-800 text-xs tracking-tighter transition-opacity" href="#">Status</a>
          </div>
          <div className="font-bold tracking-widest text-slate-900 text-xs">LEXA ENGINE V4.0</div>
        </div>
      </footer>

      <MobileNav />
    </div>
  )
}
