import React, { useState, useEffect } from "react";
import axios from "axios";

const SmartSuggestions = ({ mood, darkMode }) => {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (mood) {
      fetchSuggestions();
    }
  }, [mood]);

  const fetchSuggestions = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `http://localhost:5000/api/suggestions/${mood || "Happy"}`
      );
      setSuggestions(response.data.suggestions || []);
    } catch (error) {
      console.error("Error fetching suggestions:", error);
      setSuggestions([
        "You've got this! Keep moving forward.",
        "One step at a time. You're making progress.",
        "Remember your goals and why you started."
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getMoodInsight = (m) => {
    const insights = {
      Happy: "You're in a great space! Make the most of this energy. 🌟",
      Sad: "Remember, this is temporary. Reach out to loved ones. 💙",
      Angry: "Take a moment to breathe. You'll feel better soon. 🌬️",
      Busy: "Focus on priorities. You've got this! ⚡",
      Lazy: "Small steps lead to big wins. Start small! 🚀",
      Stressed: "You've overcome challenges before. You can do this! 💪"
    };
    return insights[m] || "Keep going! You're doing great!";
  };

  return (
    <div className={`rounded-lg p-6 ${
      darkMode ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"
    }`}>
      <h3 className="text-xl font-bold mb-4">✨ Smart Suggestions</h3>

      <div className={`p-4 rounded-lg mb-4 ${
        darkMode ? "bg-gradient-to-r from-indigo-900 to-purple-900" : "bg-gradient-to-r from-indigo-100 to-purple-100"
      }`}>
        <p className={`text-sm font-medium ${darkMode ? "text-indigo-200" : "text-indigo-900"}`}>
          {getMoodInsight(mood || "Happy")}
        </p>
      </div>

      <div className="space-y-2">
        {loading ? (
          <p className="text-center py-4">Loading suggestions...</p>
        ) : suggestions.length > 0 ? (
          suggestions.map((s, i) => (
            <div key={i} className="p-3 rounded bg-gray-100">
              💡 {s}
            </div>
          ))
        ) : (
          <p className="text-center py-4">No suggestions yet</p>
        )}
      </div>

      <button
        onClick={fetchSuggestions}
        className="w-full mt-4 px-3 py-2 rounded bg-gray-200"
      >
        🔄 Refresh Suggestions
      </button>
    </div>
  );
};

export default SmartSuggestions;