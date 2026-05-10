import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/95 backdrop-blur-xl text-white shadow-[0_25px_80px_-42px_rgba(15,23,42,0.9)]">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4 px-4 py-4 md:px-0">
        <Link href="/" className="text-2xl font-bold tracking-tight text-white">
          Argos Songs
        </Link>
        <div className="flex items-center gap-6">
          <div className="relative">
            <input
              type="text"
              placeholder="Search songs..."
              className="w-64 px-4 py-2 bg-slate-800/50 border border-slate-600 rounded-full text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
            />
            <svg className="absolute right-3 top-2.5 h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <div className="flex items-center gap-6 text-sm font-medium text-slate-300">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <Link href="/songs" className="transition hover:text-white">
              Songs
            </Link>
            <Link href="/users" className="transition hover:text-white">
              Users
            </Link>
            <Link href="/about" className="transition hover:text-white">
              About
            </Link>
            <Link href="/contact" className="transition hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}