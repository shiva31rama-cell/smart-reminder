import React, { useState, useEffect } from "react";
import { getTranslation } from "../i18n";

function MusicPlayer({ mood, language = "en" }) {
  const [playlist, setPlaylist] = useState([]);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(70);
  const [loading, setLoading] = useState(true);

  const t = (key) => getTranslation(key, language);

  useEffect(() => {
    if (mood) {
      fetchPlaylist(mood);
    }
  }, [mood]);

  const fetchPlaylist = async (selectedMood) => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:5000/api/reminders/music/${selectedMood}`);
      const data = await response.json();
      setPlaylist(data.playlist || []);
      setCurrentTrack(0);
      setIsPlaying(false);
    } catch (error) {
      console.error("Error fetching playlist:", error);
      setPlaylist([]);
    } finally {
      setLoading(false);
    }
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentTrack((prev) => (prev + 1) % playlist.length);
  };

  const handlePrevious = () => {
    setCurrentTrack((prev) => (prev - 1 + playlist.length) % playlist.length);
  };

  if (loading) {
    return (
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-6 text-white text-center">
        <p className="animate-pulse">{t('loading')}</p>
      </div>
    );
  }

  if (!playlist.length) {
    return null;
  }

  const track = playlist[currentTrack];

  return (
    <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-6 text-white shadow-lg">
      <h3 className="text-lg font-bold mb-4">{t('recommendedMusic')}</h3>

      {/* Track Info */}
      <div className="mb-4 text-center">
        <p className="text-xl font-bold">{track?.title}</p>
        <p className="text-sm opacity-90">{track?.artist}</p>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-white bg-opacity-30 rounded-full h-1 mb-4"></div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 mb-4">
        <button
          onClick={handlePrevious}
          className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition"
          title={t('previous')}
        >
          <span className="text-2xl">⏮</span>
        </button>

        <button
          onClick={handlePlayPause}
          className="p-3 bg-white bg-opacity-30 hover:bg-opacity-50 rounded-full transition text-2xl"
        >
          {isPlaying ? "⏸" : "▶"}
        </button>

        <button
          onClick={handleNext}
          className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition"
          title={t('next')}
        >
          <span className="text-2xl">⏭</span>
        </button>
      </div>

      {/* Volume Control */}
      <div className="flex items-center gap-2">
        <span className="text-sm">🔊</span>
        <input
          type="range"
          min="0"
          max="100"
          value={volume}
          onChange={(e) => setVolume(e.target.value)}
          className="w-full h-1 bg-white bg-opacity-30 rounded-full appearance-none cursor-pointer"
          style={{
            background: `linear-gradient(to right, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.5) ${volume}%, rgba(255,255,255,0.2) ${volume}%, rgba(255,255,255,0.2) 100%)`
          }}
        />
        <span className="text-sm text-right w-8">{volume}%</span>
      </div>

      {/* Track Counter */}
      <p className="text-center text-xs opacity-75 mt-4">
        {currentTrack + 1} / {playlist.length}
      </p>
    </div>
  );
}

export default MusicPlayer;
