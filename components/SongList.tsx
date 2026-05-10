'use client';

import { useState } from 'react';
import { Song } from '../types/song';
import SongCard from './SongCard';

interface SongListProps {
  songs: Song[];
}

export default function SongList({ songs }: SongListProps) {
  const [searchTerm, setSearchTerm] = useState('');
// ფილტრის ფუნქცია, რომელიც შეესაბამება სიმღერების სათაურს საძიებო ტერმინთან
  const filteredSongs = songs.filter(song =>
    song.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
// ეს კომპონენტი აჩვენებს სიმღერების სიის გვერდზე და საშუალებას აძლევს მომხმარებელს მოძებნოს სიმღერები სათაურის მიხედვით.
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search songs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full sm:max-w-md px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
      {/* სიმღერების სია */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSongs.map(song => (
          <SongCard key={song.id} song={song} />
        ))}
      </div>
      {filteredSongs.length === 0 && (
        <p className="text-center text-gray-500 mt-8">No songs found matching your search.</p>
      )}
    </div>
  );
}