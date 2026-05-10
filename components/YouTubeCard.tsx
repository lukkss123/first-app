interface YouTubeCardProps {
  url: string;
  label?: string;
}
// ქარდის კომპონენტი, რომელიც აჩვენებს YouTube ვიდეოს დეტალებს და ლინკს ვიდეოზე 
export default function YouTubeCard({ url, label }: YouTubeCardProps) {
  // Extract video ID from URL
  const videoId = url.split('v=')[1]?.split('&')[0];
  const thumbnailUrl = videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : '';
// 
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-gray-50 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden"
    >
      <div className="aspect-video bg-gray-200">
        {thumbnailUrl ? (
          <img
            src={thumbnailUrl}
            alt="YouTube video thumbnail"
            className="w-full h-full object-cover"
          />
          // 
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-500">
            YouTube Video
          </div>
        )}
        {/* ვიდეოს ლინკი YouTube-ზე */}
      </div>
      <div className="p-4">
        {label ? (
          <p className="text-sm font-semibold text-blue-600 mb-1">{label}</p>
        ) : null}
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Play on YouTube</h3>
        <p className="text-sm text-gray-600 truncate">{url}</p>
      </div>
    </a>
  );
}
