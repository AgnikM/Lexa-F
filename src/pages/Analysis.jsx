import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import MobileNav from '../components/MobileNav'
import { analysisAPI } from '../services/api'
import { generateId } from '../utils/helpers'

const tabs = [
  { id: 'url', label: 'URL', inputLabel: 'Target Link', placeholder: 'https://external-archive.lexa.com/verify...' },
  { id: 'email', label: 'Email', inputLabel: 'Email Content', placeholder: 'Paste suspicious email content or headers...' },
  { id: 'file', label: 'Document', inputLabel: 'File Hash or Content', placeholder: 'Enter file hash (SHA-256) or paste file content...' },
]

export default function Analysis() {
  const [activeTab, setActiveTab] = useState('url')
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const currentTab = tabs.find((t) => t.id === activeTab)

  const handleAnalyze = async () => {
    if (!input.trim()) {
      toast.error('Please provide input to analyze')
      return
    }

    setLoading(true)
    try {
      // Map frontend tab types to backend input_type
      const typeMap = { url: 'url', email: 'text', file: 'hash' }
      const res = await analysisAPI.analyze(typeMap[activeTab], input)

      if (res.data?.id) {
        toast.success('Analysis Complete')
        navigate(`/report/${res.data.id}`)
      } else {
        // If backend returns data without id, use generated id and store in sessionStorage
        const reportId = generateId()
        sessionStorage.setItem(`report_${reportId}`, JSON.stringify({
          ...res.data,
          id: reportId,
          input_type: activeTab,
          raw_input: input,
        }))
        toast.success('Analysis Complete')
        navigate(`/report/${reportId}`)
      }
    } catch (err) {
      // Demo fallback — generate a mock report
      const reportId = generateId()
      const mockReport = {
        id: reportId,
        input_type: activeTab,
        raw_input: input,
        threat_type: 'phishing',
        severity_score: 7.5,
        label: 'High',
        confidence: 0.85,
        attack_vector: 'credential_harvesting',
        processing_ms: 342,
        status: 'analyzed',
        message: `Analyzed: ${input}`,
      }
      sessionStorage.setItem(`report_${reportId}`, JSON.stringify(mockReport))
      toast.success('Analysis Complete (Demo)')
      navigate(`/report/${reportId}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-surface text-on-surface min-h-screen">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 pt-28 pb-24">
        {/* Section Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-extrabold tracking-tight text-on-background mb-4">Security Analysis</h1>
          <p className="text-on-surface-variant text-lg max-w-2xl">Deploy our proprietary multi-vector heuristic engine to scan links, emails, and documents for sophisticated architectural threats.</p>
        </div>

        {/* Input Panel (Bento Style) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16">
          {/* Functional Input Panel */}
          <div className="lg:col-span-8 bg-surface-container-lowest rounded-xl p-8 shadow-[0px_20px_40px_rgba(11,28,44,0.06)] relative overflow-hidden">
            {/* Tabs */}
            <div className="flex gap-2 mb-8 bg-surface-container-low p-1 rounded-full w-fit">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => { setActiveTab(tab.id); setInput('') }}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-primary-container text-white font-semibold'
                      : 'text-on-surface-variant hover:bg-surface-container'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="space-y-6">
              <div className="relative">
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2 px-1">
                  {currentTab.inputLabel}
                </label>
                {activeTab === 'email' ? (
                  <textarea
                    className="w-full bg-surface-container-high border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-on-tertiary-container transition-all text-on-surface min-h-[120px]"
                    placeholder={currentTab.placeholder}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                  />
                ) : (
                  <input
                    className="w-full bg-surface-container-high border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-on-tertiary-container transition-all text-on-surface"
                    placeholder={currentTab.placeholder}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                  />
                )}
              </div>
              <div className="flex items-center gap-4 pt-4 justify-end">
                <button
                  onClick={handleAnalyze}
                  disabled={loading}
                  className="bg-primary-container text-white px-10 py-4 rounded-xl font-bold text-lg flex items-center gap-3 active:scale-95 transition-all disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      Analyze Now
                      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Contextual Helper Panel */}
          <div className="lg:col-span-4 bg-primary-container text-white rounded-xl p-8 relative overflow-hidden group">
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <h3 className="text-xl font-bold mb-4">Real-time Heuristics</h3>
                <p className="text-on-primary-container text-sm leading-relaxed mb-6">Our engine cross-references 140+ global threat databases while simulating sandbox execution for dynamic content.</p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm font-medium">
                    <span className="material-symbols-outlined text-on-tertiary-container">check_circle</span>
                    Zero-day mitigation
                  </li>
                  <li className="flex items-center gap-3 text-sm font-medium">
                    <span className="material-symbols-outlined text-on-tertiary-container">check_circle</span>
                    SPF/DKIM verification
                  </li>
                  <li className="flex items-center gap-3 text-sm font-medium">
                    <span className="material-symbols-outlined text-on-tertiary-container">check_circle</span>
                    Malicious macro detection
                  </li>
                </ul>
              </div>
              <div className="mt-8 pt-8 border-t border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-on-tertiary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>shield_with_heart</span>
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest opacity-60">Status</div>
                    <div className="text-sm font-bold">LEXA Core Online</div>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-on-tertiary-container/10 rounded-full blur-3xl group-hover:bg-on-tertiary-container/20 transition-all duration-500"></div>
          </div>
        </section>

        {/* Results Section — Static demo */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-on-background mb-8 flex items-center gap-3">
            Latest Report
            <span className="px-3 py-1 bg-surface-container text-on-surface-variant text-xs font-black uppercase tracking-tighter rounded-full">Report ID: 99421-X</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Score Card */}
            <div className="bg-surface-container-lowest rounded-xl p-8 shadow-sm border-l-4 border-error">
              <div className="flex justify-between items-start mb-12">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Risk Index</span>
                  <h3 className="text-2xl font-bold text-error">Suspicious</h3>
                </div>
                <div className="px-3 py-1 bg-error-container text-on-error-container text-[10px] font-black uppercase rounded-lg">High Alert</div>
              </div>
              <div className="flex justify-center mb-8">
                <div className="relative flex items-center justify-center">
                  <svg className="w-48 h-48 transform -rotate-90">
                    <circle className="text-surface-container-high" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeWidth="12" />
                    <circle className="text-error" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeDasharray="552.92" strokeDashoffset="138.23" strokeWidth="12" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-5xl font-black tracking-tighter">75</span>
                    <span className="text-xs font-bold text-on-surface-variant uppercase">Critical Score</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Detailed Analysis Grid */}
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { icon: 'language', title: 'Domain Reputation', desc: 'The target domain was registered within the last 48 hours. This is a common indicator of throwaway phishing infrastructure.', status: 'Low Trust', statusColor: 'error' },
                { icon: 'alternate_email', title: 'Sender Authenticity', desc: 'DMARC policy successfully enforced. However, the sender address uses a homograph attack pattern (o vs 0).', status: 'Spoof Detected', statusColor: 'on-tertiary-container' },
                { icon: 'visibility', title: 'Visual Cloaking', desc: 'Page contains 3 invisible tracking pixels and 1 hidden form field designed to harvest session tokens.', status: 'Malicious Payload', statusColor: 'error' },
                { icon: 'hub', title: 'Network Origin', desc: 'Hosting origin traced to a high-risk ASN frequently associated with botnet control nodes.', status: 'Filtered Geo', statusColor: 'on-tertiary-container' },
              ].map((item, i) => (
                <div key={i} className="bg-surface-container-low rounded-xl p-6 flex flex-col justify-between hover:bg-surface-container transition-colors duration-300">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="material-symbols-outlined text-on-surface-variant">{item.icon}</span>
                      <h4 className="font-bold text-on-surface">{item.title}</h4>
                    </div>
                    <p className="text-sm text-on-surface-variant leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full bg-${item.statusColor}`}></span>
                    <span className={`text-xs font-bold uppercase text-${item.statusColor}`}>{item.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <MobileNav />
    </div>
  )
}
