export function Navbar() {
   return (
      <nav className="navbar-shell relative mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-white/15 bg-slate-950/70 px-6 py-4 text-slate-100 shadow-[0_18px_40px_-25px_rgba(56,189,248,0.8)] backdrop-blur-xl">
         <div className="navbar-brand text-sm font-semibold uppercase tracking-[0.28em] text-sky-200">
            My Portfolio
         </div>
         <div className="navbar-links flex items-center gap-4">
            <a className="navbar-link" href="/">Home</a>
            <a className="navbar-link" href="/project">Projects</a>
         </div>
      </nav>
   );
}