export default function Footer({ className = '' }) {
  return (
    <footer className={`w-full py-12 px-8 bg-slate-50 border-t border-slate-200/30 ${className}`}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="font-bold tracking-widest text-[#0B1C2C] text-sm">LEXA SYSTEMS</span>
          <span className="text-slate-500 text-[10px] font-sans tracking-tighter opacity-70">© 2024 ALL RIGHTS RESERVED.</span>
        </div>
        <div className="flex gap-8">
          <a className="font-sans text-xs tracking-tighter opacity-70 text-slate-500 hover:text-slate-800 hover:opacity-100 transition-opacity" href="#">Privacy</a>
          <a className="font-sans text-xs tracking-tighter opacity-70 text-slate-500 hover:text-slate-800 hover:opacity-100 transition-opacity" href="#">Terms</a>
          <a className="font-sans text-xs tracking-tighter opacity-70 text-slate-500 hover:text-slate-800 hover:opacity-100 transition-opacity" href="#">Security</a>
          <a className="font-sans text-xs tracking-tighter opacity-70 text-slate-500 hover:text-slate-800 hover:opacity-100 transition-opacity" href="#">Status</a>
        </div>
      </div>
    </footer>
  )
}
