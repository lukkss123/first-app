import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-transparent">
      <div className="container mx-auto px-4 py-10">
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-[0_40px_120px_-48px_rgba(15,23,42,0.7)] backdrop-blur-xl">
          <p className="text-sm uppercase tracking-[0.32em] text-sky-300/80 mb-4">
            About Us
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold text-white mb-4">
            Welcome to Argos Songs
          </h1>
          <p className="max-w-3xl text-slate-300 text-lg leading-8 mb-8">
            Argos Songs is a modern music app designed to help you discover, explore, and enjoy your favorite tracks.
            We focus on delivering a clean listening experience with curated playlists, beautiful visuals, and easy navigation.
          </p>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-white/5 bg-slate-950/80 p-6 text-slate-200 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.6)]">
              <h2 className="text-xl font-semibold text-white mb-3">Our Mission</h2>
              <p className="text-slate-400 leading-7">
                To make music browsing effortless, inspiring, and enjoyable for everyone.
              </p>
            </div>
            <div className="rounded-3xl border border-white/5 bg-slate-950/80 p-6 text-slate-200 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.6)]">
              <h2 className="text-xl font-semibold text-white mb-3">Why Argos</h2>
              <p className="text-slate-400 leading-7">
                We provide a polished experience with handpicked songs, easy discovery, and a sleek interface.
              </p>
            </div>
            <div className="rounded-3xl border border-white/5 bg-slate-950/80 p-6 text-slate-200 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.6)]">
              <h2 className="text-xl font-semibold text-white mb-3">Get Connected</h2>
              <p className="text-slate-400 leading-7">
                Have feedback or a feature suggestion? Visit the Contact page and send us a message.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Link href="/songs" className="inline-flex items-center justify-center rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-400">
              Browse songs
            </Link>
            <Link href="/contact" className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-950/80 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white">
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
