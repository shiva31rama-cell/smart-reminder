import SmartSuggestions from "./SmartSuggestions";
import React, { useState, useEffect } from "react";
import axios from "axios";
import ReminderInput from "./ReminderInput";
import ReminderList from "./ReminderList";
import MoodPanel from "./MoodPanel";
import MusicPanel from "./MusicPanel";

const Dashboard = ({ user, setUser, darkMode, toggleDarkMode, language, changeLanguage, t }) => {
  const [reminders, setReminders] = useState([]);
  const [todayReminders, setTodayReminders] = useState([]);
  const [mood, setMood] = useState(user.mood);
  const [loading, setLoading] = useState(true);
  const [aiMode, setAiMode] = useState(user.aiMode);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    fetchReminders();
    const interval = setInterval(fetchReminders, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchReminders = async () => {
    try {
      setLoading(true);
      const [allRes, todayRes] = await Promise.all([
        axios.get(`http://localhost:5000/api/reminders/user/${user.id}`),
        axios.get(`http://localhost:5000/api/reminders/user/${user.id}/today`)
      ]);
      setReminders(allRes.data.data || allRes.data);
      setTodayReminders(todayRes.data.data || todayRes.data);
    } catch (error) {
      console.error("Error fetching reminders:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleMoodChange = async (newMood) => {
    setMood(newMood);
    try {
      await axios.patch(`http://localhost:5000/api/users/${user.id}/mood`, {
        mood: newMood
      });
    } catch (error) {
      console.error("Error updating mood:", error);
    }
  };

  const handleAiModeToggle = async () => {
    const newAiMode = !aiMode;
    setAiMode(newAiMode);
    try {
      await axios.patch(`http://localhost:5000/api/users/${user.id}/mode`, {
        aiMode: newAiMode
      });
    } catch (error) {
      console.error("Error updating mode:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("smartReminderUser");
    setUser(null);
  };

  return (
    <div className={`min-h-screen transition-colors ${darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"}`}>
      {/* Header */}
      <header className={`sticky top-0 z-50 backdrop-blur-lg ${
        darkMode
          ? "bg-gray-800/80 border-b border-gray-700"
          : "bg-white/80 border-b border-gray-200"
      }`}>
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-3xl">📝</div>
            <div>
              <h1 className="text-2xl font-bold">Smart Reminder</h1>
              <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
                {user.domain} • {user.language}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* AI Mode Toggle */}
            <button
              onClick={handleAiModeToggle}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                aiMode
                  ? darkMode
                    ? "bg-indigo-500 text-white"
                    : "bg-indigo-600 text-white"
                  : darkMode
                  ? "bg-gray-700 text-gray-300"
                  : "bg-gray-200 text-gray-700"
              }`}
              title={aiMode ? "AI Mode ON" : "Manual Mode ON"}
            >
              {aiMode ? "🤖 AI" : "👤 Manual"}
            </button>

            {/* Dark Mode */}
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-lg transition-all ${
                darkMode
                  ? "bg-gray-700 hover:bg-gray-600"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
              title="Toggle dark mode"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>

            {/* Menu */}
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className={`p-2 rounded-lg transition-all ${
                  darkMode
                    ? "bg-gray-700 hover:bg-gray-600"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                ⋮
              </button>

              {showMenu && (
                <div className={`absolute right-0 mt-2 w-48 rounded-lg shadow-lg ${
                  darkMode ? "bg-gray-800" : "bg-white"
                }`}>
                  <div className="p-3 border-b border-gray-300 dark:border-gray-700">
                    <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2">{t('switchLanguage')}</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          changeLanguage('en');
                          setShowMenu(false);
                        }}
                        className={`flex-1 py-1 px-2 rounded text-sm transition ${
                          language === 'en'
                            ? 'bg-indigo-600 text-white'
                            : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                        }`}
                      >
                        English
                      </button>
                      <button
                        onClick={() => {
                          changeLanguage('te');
                          setShowMenu(false);
                        }}
                        className={`flex-1 py-1 px-2 rounded text-sm transition ${
                          language === 'te'
                            ? 'bg-indigo-600 text-white'
                            : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                        }`}
                      >
                        తెలుగు
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      handleLogout();
                      setShowMenu(false);
                    }}
                    className={`w-full text-left px-4 py-2 rounded-lg hover:opacity-75 transition-opacity`}
                  >
                    🚪 {t('logout')}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick reminder input */}
            <ReminderInput user={user} fetchReminders={fetchReminders} darkMode={darkMode} />

            {/* Today's Reminders */}
            <div className={`rounded-lg p-6 ${
              darkMode ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"
            }`}>
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                📅 Today's Reminders {todayReminders.length > 0 && `(${todayReminders.length})`}
              </h2>
              {loading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div>
                </div>
              ) : todayReminders.length > 0 ? (
                <ReminderList 
                  reminders={todayReminders} 
                  fetchReminders={fetchReminders}
                  user={user}
                  darkMode={darkMode}
                />
              ) : (
                <p className={`text-center py-8 ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
                  No reminders for today. Create one to get started! 🚀
                </p>
              )}
            </div>

            {/* All Reminders */}
            <div className={`rounded-lg p-6 ${
              darkMode ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"
            }`}>
              <h2 className="text-xl font-bold mb-4">📋 All Reminders</h2>
              {reminders.length > 0 ? (
                <ReminderList 
                  reminders={reminders} 
                  fetchReminders={fetchReminders}
                  user={user}
                  darkMode={darkMode}
                />
              ) : (
                <p className={`text-center py-8 ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
                  No reminders yet. Your dashboard is clean! ✨
                </p>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Mood Panel */}
            <MoodPanel 
              mood={mood} 
              onMoodChange={handleMoodChange}
              darkMode={darkMode}
            />

            {/* Smart Suggestions */}
            <SmartSuggestions 
              mood={mood}
              darkMode={darkMode}
            />

            {/* Music Panel */}
            <MusicPanel 
              mood={mood}
              darkMode={darkMode}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
