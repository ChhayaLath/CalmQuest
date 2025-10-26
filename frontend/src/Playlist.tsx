import React, { useState, useEffect } from 'react';
import playlistData from './playlist.json';
import { Search } from 'lucide-react';

interface Song {
  title: string;
  artist: string;
  url: string;
}

interface Category {
  category: string;
  icon: string;
  songs: Song[];
}

const Playlist: React.FC = () => {
  const [playlist, setPlaylist] = useState<Category[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setPlaylist(playlistData);
  }, []);

  const filteredPlaylist = playlist
    .map((cat) => ({
      ...cat,
      songs: cat.songs.filter((song) =>
        `${song.title} ${song.artist} ${cat.category}`
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      ),
    }))
    .filter((cat) => cat.songs.length > 0);

  return (
    <div className="flex flex-col bg-[#F7EBD8]">
      {/* Motivational Banner */}
      <div className="flex bg-[#DCBA85] h-20 w-screen items-center p-4 relative mb-10">
  <img src="./src/assets/logo.png" className="h-8 absolute left-4" />
  <h1 className="text-5xl font-extrabold text-[#A96B6C] w-full text-center">Welcome to CalmQuest's Audio Journey</h1>
</div>

      {/* Search Input */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="relative mb-8">
          <input
            type="text"
            placeholder="Search by title, artist, or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-4 pl-12 rounded-xl border border-[#98626f] focus:outline-none focus:ring-2 focus:ring-[#a96b6c] bg-white text-[#98626f] placeholder-[#98626f]"
          />
          <Search className="absolute left-4 top-4 text-[#98626f]" />
        </div>

        {/* Songs */}
        {filteredPlaylist.length === 0 && (
          <p className="text-center text-[#98626f]">No matching songs found.</p>
        )}

        <div className="space-y-10">
          {filteredPlaylist.map((cat, idx) => (
            <div key={idx}>
              <h2 className="text-2xl font-semibold mb-4 flex items-center gap-3 text-[#a96b6c]">
                <span>{cat.icon}</span> {cat.category}
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {cat.songs.map((song, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl shadow-lg p-6 border border-[#ba8274] hover:bg-[#f3e1c7] transition-all"
                  >
                    <div>
                      <h3 className="text-xl font-medium text-[#98626f]">{song.title}</h3>
                      <p className="text-md text-[#cb9c7d]">{song.artist}</p>
                    </div>
                    <audio
                      controls
                      className="mt-4 w-full rounded-xl bg-[#f1d6b8] outline-none"
                    >
                      <source src={song.url} type="audio/mpeg" />
                      Your browser does not support the audio element.
                    </audio>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 bg-[#DCBA85] p-6 w-full">
        <div className="text-center">
          <p className="text-[#A96B6C] font-semibold text-lg mb-4">Our Features</p>
          <div className="flex justify-center items-start gap-16 text-[#F7EBDB]">
            <div className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm">
              <span>Mood tracker</span>
              <span>Playlist</span>
              <span>Books</span>
              <span>To-do list</span>
              <span>Journal Prompts</span>
              <span>Community Connect</span>
              <span>Ask CalmBot</span>
            </div>
          </div>
        </div>
        <div className="text-right mt-4 text-xs text-[#5C4033] pr-4">
          © CalmQuest 2025
        </div>
      </footer>
    </div>
  );
};

export default Playlist;
