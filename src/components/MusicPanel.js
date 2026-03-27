import React, { useState, useEffect } from "react";
import axios from "axios";

const MusicPanel = ({ mood, darkMode }) => {
  const [playlist, setPlaylist] = useState([]);
  const [musicType, setMusicType] = useState("");
  const [playing, setPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(null);

  useEffect(() => {
    fetchMusic();
  }, [mood]);

  const fetchMusic = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/music/${mood}`
      );
      setPlaylist(response.data.playlist || []);
      setMusicType(response.data.musicType);
    } catch (error) {
      console.error("Error fetching music:", error);
    }
  };

  const playTrack = (track) => {
    setCurrentTrack(track);
    setPlaying(true);
    // Simulate playing music - in real app, would use Web Audio API or streaming service
    setTimeout(() => setPlaying(false), 3000);
  };

  return (
    <div className={`rounded-lg p-6 ${
      darkMode ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"
    }`}>
      <h3 className="text-xl font-bold mb-2">🎵 Mood Music</h3>
      <p className={`text-sm mb-4 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
        {musicType}
      </p>

      <div className="space-y-2 max-h-64 overflow-y-auto">
        {playlist.length > 0 ? (
          playlist.map((track) => (
            <button
              key={track.id}
              onClick={() => playTrack(track)}
              className={`w-full text-left p-3 rounded-lg transition-all ${
                currentTrack?.id === track.id && playing
                  ? darkMode
                    ? "bg-indigo-600 text-white"
                    : "bg-indigo-600 text-white"
                  : darkMode
                  ? "bg-gray-700 hover:bg-gray-600 text-gray-100"
                  : "bg-gray-100 hover:bg-gray-200 text-gray-900"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className={`${playing && currentTrack?.id === track.id ? "animate-bounce" : ""}`}>
                  {playing && currentTrack?.id === track.id ? "🔊" : "▶️"}
                </span>
                <div className="flex-1">
                  <p className="font-medium text-sm">{track.title}</p>
                  <p className={`text-xs ${
                    currentTrack?.id === track.id && playing
                      ? "text-blue-100"
                      : darkMode
                      ? "text-gray-400"
                      : "text-gray-600"
                  }`}>
                    {track.artist}
                  </p>
                </div>
              </div>
            </button>
          ))
        ) : (
          <p className={`text-sm text-center py-4 ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
            No music available
          </p>
        )}
      </div>

      {currentTrack && playing && (
        <div className={`mt-4 p-3 rounded-lg text-center text-sm ${
          darkMode ? "bg-gray-700" : "bg-gray-100"
        }`}>
          Now playing: <strong>{currentTrack.title}</strong> 🎶
        </div>
      )}

      <button
        onClick={fetchMusic}
        className={`w-full mt-4 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
          darkMode
            ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
        }`}
      >
        🔄 More Music
      </button>
    </div>
  );
};

export default MusicPanel;
