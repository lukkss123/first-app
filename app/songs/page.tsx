import { songs } from '../../data/songs';
import SongList from '../../components/SongList';
import YouTubeCard from '../../components/YouTubeCard';

const youtubeLinks = [
  'https://www.youtube.com/watch?v=TLbH0sF_xOA',
  'https://www.youtube.com/watch?v=70DheUfTEA0',
  'https://www.youtube.com/watch?v=0DQLD0sD_bc',
];
// ეს გვერდი აჩვენებს ყველა სიმღერას და ასევე YouTube-ის ვიდეოების ქარდებს, .
export default function SongsPage() {
  return (
    <div>
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-800">All Songs</h1>
          <p className="text-gray-600 mt-2">Browse and search through our collection of Argos songs</p>
        </div>
      </div>
      <SongList songs={songs} />
      <div className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">YouTube Playlist Cards</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {youtubeLinks.map((url, index) => (
            <YouTubeCard key={url} url={url} label={`#${index + 1}`} />
          ))}
        </div>
      </div>
    </div>
  );
}