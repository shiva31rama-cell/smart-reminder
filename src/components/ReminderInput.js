import React, { useState } from "react";
import axios from "axios";

const ReminderInput = ({ user, fetchReminders, darkMode }) => {
  const [reminderText, setReminderText] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);

  // FIX 5: FRONTEND PERFORMANCE + LOADING STATE
  const addReminder = async () => {
    if (!reminderText.trim()) return;

    try {
      setLoading(true);

      await axios.post("http://localhost:5000/api/reminders", {
        userId: user.id,
        text: reminderText,
        mood: user.mood,
        aiMode: user.aiMode !== false,
        dueDate: dueDate || new Date().toISOString(),
        recurring: "none"
      });

      setReminderText("");
      setDueDate("");
      
      // FIX 7: Refresh data after create
      await fetchReminders();
    } catch (error) {
      console.error("Error adding reminder:", error);
      alert("Failed to add reminder");
    } finally {
      setLoading(false);
    }
  };

  const startVoiceInput = () => {
    if (!("webkitSpeechRecognition" in window)) {
      alert("Speech recognition not supported in your browser");
      return;
    }

    const recognition = new window.webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = user.language === "Telugu" ? "te-IN" : "en-US";

    setIsListening(true);

    recognition.onresult = (event) => {
      let interimTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          setReminderText(prev => prev + transcript);
        } else {
          interimTranscript += transcript;
        }
      }
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      setUploading(true);
      const response = await axios.post("http://localhost:5000/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      setReminderText(prev => 
        prev ? `${prev} [Attached: ${response.data.originalName}]` : `[Attached: ${response.data.originalName}]`
      );
    } catch (error) {
      console.error("Error uploading file:", error);
      alert("Failed to upload file");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className={`rounded-lg p-6 ${
      darkMode ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200"
    }`}>
      <h2 className="text-2xl font-bold mb-4">⚡ Quick Reminder</h2>
      
      <div className="space-y-4">
        {/* Main Input */}
        <div className="relative">
          <textarea
            value={reminderText}
            onChange={(e) => setReminderText(e.target.value)}
            placeholder="What do you need to remember? (Create in ≤5 seconds!)"
            className={`w-full px-4 py-3 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
              darkMode
                ? "bg-gray-700 text-white placeholder-gray-400 border border-gray-600"
                : "bg-gray-50 text-gray-900 placeholder-gray-500 border border-gray-300"
            }`}
            rows="3"
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.ctrlKey) {
                addReminder();
              }
            }}
          />
          <p className={`text-xs mt-2 ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
            💡 Tip: Press Ctrl+Enter to quickly add
          </p>
        </div>

        {/* Date Input */}
        <div>
          <label className={`block text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
            📅 Due Date (Optional)
          </label>
          <input
            type="datetime-local"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className={`w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
              darkMode
                ? "bg-gray-700 text-white border border-gray-600"
                : "bg-gray-50 text-gray-900 border border-gray-300"
            }`}
          />
        </div>

        {/* Quick Actions */}
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={addReminder}
            disabled={!reminderText.trim() || loading}
            className={`flex-1 px-4 py-3 rounded-lg font-semibold transition-all ${
              reminderText.trim() && !loading
                ? "text-white bg-indigo-600 hover:bg-indigo-700"
                : darkMode
                ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            {loading ? "⏳ Adding..." : "✅ Add Reminder"}
          </button>

          <button
            onClick={startVoiceInput}
            disabled={isListening || loading}
            className={`px-4 py-3 rounded-lg font-semibold transition-all ${
              isListening
                ? darkMode
                  ? "bg-red-600 text-white"
                  : "bg-red-500 text-white"
                : darkMode
                ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
            title="Voice input"
          >
            {isListening ? "🎤 Listening..." : "🎤"}
          </button>

          <label className={`px-4 py-3 rounded-lg font-semibold cursor-pointer transition-all inline-block ${
            darkMode
              ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`} title="Upload file">
            📎
            <input
              type="file"
              onChange={handleFileUpload}
              disabled={uploading || loading}
              className="hidden"
              accept="image/*,video/*,audio/*,.txt,.pdf,.doc,.docx"
            />
          </label>
        </div>

        {uploading && (
          <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
            📤 Uploading file...
          </p>
        )}
      </div>

      {/* Double Click Gesture Info */}
      <p className={`text-xs mt-4 p-2 rounded ${
        darkMode ? "bg-gray-700 text-gray-400" : "bg-gray-100 text-gray-600"
      }`}>
        💡 Gesture tips: Double-click anywhere to add reminder, Long-press to activate voice
      </p>
    </div>
  );
};

export default ReminderInput;
