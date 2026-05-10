// ეს ფაილი შეიცავს სიმღერების ტიპებს და პლეილისტის ტიპს.
export interface Song {
  id: string;
  title: string;
  artist: string;
  genre: string;
  year: number;
  duration: string;
  rating: number;
  description?: string;
  youtubeUrl?: string;
  imageUrl?: string;
}

export interface Playlist {
  name: string;
  songs: Song[];
}
