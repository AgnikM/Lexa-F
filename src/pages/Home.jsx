import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import MobileNav from '../components/MobileNav'

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="bg-surface text-on-surface min-h-screen">
      <Navbar variant="home" />

      <main className="pt-24">
        {/* Hero Section */}
        <section className="px-6 py-24 md:py-32 max-w-screen-2xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 space-y-8">
            <div className="inline-flex items-center gap-2 bg-surface-container-high px-4 py-2 rounded-full">
              <span className="w-2 h-2 rounded-full bg-on-tertiary-container animate-pulse"></span>
              <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">System Active: Monitoring 1.2M Assets</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-on-surface leading-[0.9]">
              Intelligent Threat <br /> Detection, Simplified.
            </h1>
            <p className="text-lg md:text-xl text-on-surface-variant max-w-xl leading-relaxed">
              Deploy an invisible shield powered by neural-pattern recognition. LEXA isolates document malware, identifies phishing vectors, and scores risks in microseconds.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate('/analysis')}
                className="bg-primary-container text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-black transition-all group"
              >
                Start Analysis
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
              <button className="bg-surface-container-lowest border border-outline-variant/30 text-on-surface px-8 py-4 rounded-xl font-bold hover:bg-surface-container-low transition-all">
                View Demo
              </button>
            </div>
          </div>

          <div className="flex-1 relative">
            <div className="bg-primary-container rounded-[2rem] aspect-square w-full max-w-md ml-auto overflow-hidden relative shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-container to-tertiary-container"></div>
              <div className="absolute inset-0 flex items-center justify-center p-8">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl w-full">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-mono text-white/70">Scanning Core_v4.sys</span>
                    <span className="material-symbols-outlined text-on-tertiary-container">radar</span>
                  </div>
                  <div className="h-1 bg-white/10 rounded-full overflow-hidden mb-6">
                    <div className="bg-on-tertiary-container h-full w-2/3 animate-pulse"></div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg">
                      <span className="text-xs text-white">Encrypted Link Scanned</span>
                      <span className="text-[10px] bg-green-500/20 text-green-400 px-2 py-1 rounded">SAFE</span>
                    </div>
                    <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg">
                      <span className="text-xs text-white">PDF Attachment</span>
                      <span className="text-[10px] bg-red-500/20 text-red-400 px-2 py-1 rounded">MALWARE</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Features Section */}
        <section className="bg-surface-container-low py-24 px-6">
          <div className="max-w-screen-2xl mx-auto">
            <div className="mb-16">
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-on-surface mb-4">Precision Components</h2>
              <p className="text-on-surface-variant max-w-md">Our surgical approach to security ensures zero false positives while maintaining maximum throughput.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Feature 1: Link Scanner */}
              <div className="md:col-span-8 bg-surface-container-lowest rounded-[2rem] p-8 flex flex-col md:flex-row gap-8 overflow-hidden group hover:shadow-xl transition-all duration-500">
                <div className="flex-1 space-y-4">
                  <div className="w-12 h-12 bg-surface-container-high rounded-full flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary-container">link</span>
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight">Link Threat Scanner</h3>
                  <p className="text-on-surface-variant leading-relaxed">Instantly verify the integrity of redirects and shortened URLs using our real-time global reputation engine.</p>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                      <span className="material-symbols-outlined text-[18px] text-on-tertiary-container">check_circle</span>
                      Zero-day detection
                    </li>
                    <li className="flex items-center gap-2 text-sm text-on-surface-variant">
                      <span className="material-symbols-outlined text-[18px] text-on-tertiary-container">check_circle</span>
                      Redirect tracing
                    </li>
                  </ul>
                </div>
                <div className="flex-1 relative min-h-[240px] bg-gradient-to-br from-primary-container/20 to-on-tertiary-container/10 rounded-2xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-8xl text-primary-container/20">link</span>
                </div>
              </div>

              {/* Feature 2: Scoring */}
              <div className="md:col-span-4 bg-primary-container text-white rounded-[2rem] p-8 flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300">
                <div className="space-y-4">
                  <span className="material-symbols-outlined text-4xl text-on-tertiary-container" style={{ fontVariationSettings: "'FILL' 1" }}>analytics</span>
                  <h3 className="text-2xl font-bold tracking-tight">Real-time Risk Scoring</h3>
                  <p className="text-white/70 text-sm leading-relaxed">Receive a definitive confidence score (0-100) for every analyzed asset within 200ms.</p>
                </div>
                <div className="mt-8">
                  <div className="text-5xl font-black tracking-tighter text-on-tertiary-container">99.8%</div>
                  <div className="text-xs uppercase tracking-widest text-white/50 mt-1">Accuracy Rating</div>
                </div>
              </div>

              {/* Feature 3: Phishing */}
              <div className="md:col-span-4 bg-surface-container-lowest rounded-[2rem] p-8 space-y-4 hover:shadow-lg transition-all">
                <div className="w-12 h-12 bg-error-container/20 rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-error">alternate_email</span>
                </div>
                <h3 className="text-xl font-bold tracking-tight">Email Phishing Detection</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">Deep-learning analysis of sender headers, body sentiment, and hidden metadata to catch complex spoofing.</p>
              </div>

              {/* Feature 4: Document Analysis */}
              <div className="md:col-span-8 bg-surface-container-lowest rounded-[2rem] p-8 flex flex-col md:flex-row items-center gap-8 hover:shadow-lg transition-all overflow-hidden">
                <div className="flex-1">
                  <h3 className="text-xl font-bold tracking-tight mb-2">Document Malware Analysis</h3>
                  <p className="text-on-surface-variant text-sm leading-relaxed mb-4">LEXA's sandboxed environment dissects PDFs and Office docs to neutralize macros and embedded scripts before they reach your network.</p>
                  <button className="text-primary-container text-xs font-black uppercase tracking-widest flex items-center gap-2">
                    Explore Sandbox <span className="material-symbols-outlined text-sm">open_in_new</span>
                  </button>
                </div>
                <div className="flex-1 bg-surface-container-low w-full h-32 rounded-xl border border-dashed border-outline-variant flex items-center justify-center">
                  <div className="flex gap-4">
                    <div className="w-10 h-12 bg-white rounded shadow-sm flex items-center justify-center"><span className="material-symbols-outlined text-slate-400">picture_as_pdf</span></div>
                    <div className="w-10 h-12 bg-white rounded shadow-sm flex items-center justify-center"><span className="material-symbols-outlined text-slate-400">description</span></div>
                    <div className="w-10 h-12 bg-white rounded shadow-sm flex items-center justify-center"><span className="material-symbols-outlined text-slate-400">folder_zip</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-24 px-6 max-w-screen-2xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black tracking-tighter">Architecture of Defense</h2>
            <div className="h-1 w-24 bg-primary-container mx-auto mt-4"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
            <div className="hidden md:block absolute top-12 left-0 w-full h-[1px] bg-slate-200 z-0"></div>
            <div className="relative z-10 text-center space-y-6">
              <div className="w-24 h-24 bg-surface-container-lowest rounded-full flex items-center justify-center mx-auto shadow-xl ring-8 ring-surface">
                <span className="text-2xl font-black">01</span>
              </div>
              <h3 className="text-xl font-bold">Ingest</h3>
              <p className="text-on-surface-variant text-sm px-4">Upload documents or paste URLs into our secure high-speed gateway for immediate isolation.</p>
            </div>
            <div className="relative z-10 text-center space-y-6">
              <div className="w-24 h-24 bg-surface-container-lowest rounded-full flex items-center justify-center mx-auto shadow-xl ring-8 ring-surface">
                <span className="text-2xl font-black">02</span>
              </div>
              <h3 className="text-xl font-bold">Heuristic Scan</h3>
              <p className="text-on-surface-variant text-sm px-4">Our neural engine runs 1,400+ checks against global threat intelligence databases simultaneously.</p>
            </div>
            <div className="relative z-10 text-center space-y-6">
              <div className="w-24 h-24 bg-primary-container text-white rounded-full flex items-center justify-center mx-auto shadow-xl ring-8 ring-surface">
                <span className="text-2xl font-black">03</span>
              </div>
              <h3 className="text-xl font-bold">Verdict</h3>
              <p className="text-on-surface-variant text-sm px-4">Receive an immutable analysis report and safe-previews of all processed assets.</p>
            </div>
          </div>
        </section>

        {/* Trust Section */}
        <section className="bg-surface py-20 px-6 border-y border-outline-variant/10">
          <div className="max-w-screen-2xl mx-auto flex flex-col items-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-on-surface-variant mb-10">Trusted By Global Security Operations</p>
            <div className="flex flex-wrap justify-center gap-12 md:gap-24 grayscale opacity-40 hover:grayscale-0 transition-all duration-500">
              <div className="flex items-center gap-2 font-bold text-2xl tracking-tighter"><span className="material-symbols-outlined text-3xl">verified_user</span> SHIELD</div>
              <div className="flex items-center gap-2 font-bold text-2xl tracking-tighter"><span className="material-symbols-outlined text-3xl">security</span> NEXUS</div>
              <div className="flex items-center gap-2 font-bold text-2xl tracking-tighter"><span className="material-symbols-outlined text-3xl">terminal</span> CORE</div>
              <div className="flex items-center gap-2 font-bold text-2xl tracking-tighter"><span className="material-symbols-outlined text-3xl">lan</span> GRID</div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 w-full py-12 px-8 border-t border-slate-200/30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="text-2xl font-bold tracking-widest">LEXA</div>
            <p className="font-sans text-xs tracking-tighter opacity-70">© 2024 LEXA SYSTEMS. ALL RIGHTS RESERVED.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-8 font-sans text-xs tracking-tighter">
            <a className="text-slate-500 hover:text-slate-800 transition-opacity" href="#">Privacy</a>
            <a className="text-slate-500 hover:text-slate-800 transition-opacity" href="#">Terms</a>
            <a className="text-slate-500 hover:text-slate-800 transition-opacity" href="#">Security</a>
            <a className="text-slate-500 hover:text-slate-800 transition-opacity" href="#">Status</a>
          </div>
          <div className="flex gap-4">
            <a className="w-10 h-10 rounded-full bg-slate-200/50 flex items-center justify-center hover:bg-primary-container hover:text-white transition-all" href="#"><span className="material-symbols-outlined text-lg">public</span></a>
            <a className="w-10 h-10 rounded-full bg-slate-200/50 flex items-center justify-center hover:bg-primary-container hover:text-white transition-all" href="#"><span className="material-symbols-outlined text-lg">forum</span></a>
          </div>
        </div>
      </footer>

      <MobileNav />
    </div>
  )
}
