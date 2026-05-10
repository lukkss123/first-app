import Link from 'next/link';
import { Song } from '../types/song';

interface SongCardProps {
  song: Song;
  showLink?: boolean;
}
// ქარდის კომპონენტი, რომელიც აჩვენებს სიმღერის დეტალებს და ლინკს YouTube-ზე
export default function SongCard({ song, showLink = true }: SongCardProps) {
  const cardContent = (
    <div className="bg-slate-950/95 border border-white/5 rounded-[1.75rem] shadow-[0_24px_80px_-36px_rgba(15,23,42,0.7)] overflow-hidden transform transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_96px_-34px_rgba(15,23,42,0.78)]">
      {song.imageUrl && (
        <img
          src={song.imageUrl}
          alt={`${song.title} cover`}
          className="w-full h-52 object-cover"
        />
      )}
      {/* სიმღერის დეტალები */}
      <div className="p-6 space-y-4">
        <div className="flex flex-wrap gap-2 text-sm text-slate-300">
          <span className="rounded-full bg-slate-800/90 px-3 py-1 text-slate-200">{song.genre}</span>
          <span className="rounded-full bg-slate-800/90 px-3 py-1 text-slate-200">{song.year}</span>
          <span className="rounded-full bg-slate-800/90 px-3 py-1 text-slate-200">{song.duration}</span>
        </div>
         
        <div className="space-y-2">
          <h3 className="text-2xl font-semibold text-white">{song.title}</h3>
          <p className="text-slate-300">Artist: <span className="font-medium text-slate-100">{song.artist}</span></p>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-300">
            <span className="font-medium text-slate-100">Rating</span>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className={`text-lg ${i < song.rating ? 'text-amber-400' : 'text-slate-500'}`}
                >
                  ★
                </span>
              ))}
            </div>
          </div>
          {song.youtubeUrl && (
            <a
              href={song.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-fuchsia-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-fuchsia-400"
            >
              Listen
            </a>
          )}
        </div>

        {song.description && <p className="text-slate-300 leading-7">{song.description}</p>}
      </div>
    </div>
  );
// თუ showLink პარამეტრი trueა, ქარდი იქნება ლინკი სიმღერის დეტალების გვერდზე, წინააღმდეგ შემთხვევაში უბრალოდ ქარდის კონტენტი იქნება გამოჩენილი
  if (showLink) {
    return (
      <Link href={`/songs/${song.id}`} className="block">
        {cardContent}
      </Link>
    );
  }

  return cardContent;
}