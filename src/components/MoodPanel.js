import React, { useState } from "react";
import axios from "axios";

const MoodPanel = ({ mood, onMoodChange, darkMode }) => {
  const moods = ["Happy", "Sad", "Angry", "Busy", "Lazy", "Stressed"];
  const [customMood, setCustomMood] = useState("");
  const [showCustom, setShowCustom] = useState(false);

  const getMoodEmoji = (m) => {
    const emojiMap = {
      Happy: "😊",
      Sad: "😢",
      Angry: "😠",
      Busy: "😤",
      Lazy: "😴",
      Stressed: "😰"
    };
    return emojiMap[m] || "😐";
  };

  const handleCustomMood = () => {
    if (customMood.trim()) {
      onMoodChange(customMood);
      setCustomMood("");
      setShowCustom(false);
    }
  };

  return (
    <div className={`rounded-lg p-6 ${
      darkMode ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"
    }`}>
      <h3 className="text-xl font-bold mb-4">😊 Mood Selector</h3>
      
      <div className="grid grid-cols-3 gap-2 mb-4">
        {moods.map(m => (
          <button
            key={m}
            onClick={() => onMoodChange(m)}
            className={`p-3 rounded-lg text-sm font-medium transition-all ${
              mood === m
                ? "ring-2 ring-indigo-500 " + (darkMode ? "bg-indigo-500 bg-opacity-20" : "bg-indigo-100")
                : darkMode
                ? "bg-gray-700 hover:bg-gray-600"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
            title={m}
          >
            <div className="text-2xl mb-1">{getMoodEmoji(m)}</div>
            <div className="text-xs">{m}</div>
          </button>
        ))}
      </div>

      {/* Custom Mood */}
      {showCustom ? (
        <div className="flex gap-2">
          <input
            type="text"
            value={customMood}
            onChange={(e) => setCustomMood(e.target.value)}
            placeholder="Enter custom mood..."
            className={`flex-1 px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
              darkMode
                ? "bg-gray-700 text-white placeholder-gray-400"
                : "bg-gray-100 text-gray-900 placeholder-gray-500"
            }`}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleCustomMood();
            }}
          />
          <button
            onClick={handleCustomMood}
            className="px-3 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700"
          >
            ✓
          </button>
        </div>
      ) : (
        <button
          onClick={() => setShowCustom(true)}
          className={`w-full px-3 py-2 rounded-lg text-sm font-medium transition-all ${
            darkMode
              ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          ➕ Custom Mood
        </button>
      )}

      {/* Current Status */}
      <div className={`mt-4 p-3 rounded-lg text-center ${
        darkMode ? "bg-gray-700" : "bg-gray-100"
      }`}>
        <p className={`text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
          Your mood: {getMoodEmoji(mood)} <strong>{mood}</strong>
        </p>
      </div>
    </div>
  );
};

export default MoodPanel;
