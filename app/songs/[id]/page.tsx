import { notFound } from 'next/navigation';
import Link from 'next/link';
import { songs } from '../../../data/songs';
import SongCard from '../../../components/SongCard';

interface SongDetailPageProps {
  params: {
    id: string;
  };
}
// ეს გვერდი აჩვენებს კონკრეტული სიმღერის დეტალებს, 
export default function SongDetailPage({ params }: SongDetailPageProps) {
  const { id } = params;
  const song = songs.find((song) => song.id === id);

  if (!song) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Song Details
        </h1>
        <SongCard song={song} showLink={false} />
        <div className="mt-8 text-center">
          <Link
            href="/songs"
            className="inline-block bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors duration-300"
          >
            Back to Songs
          </Link>
        </div>
      </div>
    </div>
  );
}