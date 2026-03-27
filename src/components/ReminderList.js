import React, { useState } from "react";
import axios from "axios";

const ReminderList = ({ reminders, fetchReminders, user, darkMode }) => {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const deleteReminder = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/reminders/${id}`);
      fetchReminders();
    } catch (error) {
      console.error("Error deleting reminder:", error);
    }
  };

  const toggleComplete = async (reminder) => {
    try {
      await axios.patch(`http://localhost:5000/api/reminders/${reminder.id}`, {
        completed: !reminder.completed
      });
      fetchReminders();
    } catch (error) {
      console.error("Error updating reminder:", error);
    }
  };

  const snoozeReminder = async (id) => {
    try {
      await axios.post(`http://localhost:5000/api/reminders/${id}/snooze`, {
        minutes: 5
      });
      fetchReminders();
    } catch (error) {
      console.error("Error snoozing reminder:", error);
    }
  };

  const startEdit = (reminder) => {
    setEditingId(reminder.id);
    setEditText(reminder.text);
  };

  const saveEdit = async (id) => {
    try {
      await axios.patch(`http://localhost:5000/api/reminders/${id}`, {
        text: editText
      });
      setEditingId(null);
      fetchReminders();
    } catch (error) {
      console.error("Error updating reminder:", error);
    }
  };

  const getMoodEmoji = (mood) => {
    const emojiMap = {
      Happy: "😊",
      Sad: "😢",
      Angry: "😠",
      Busy: "😤",
      Lazy: "😴",
      Stressed: "😰"
    };
    return emojiMap[mood] || "😐";
  };

  if (reminders.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      {reminders.map(reminder => (
        <div
          key={reminder.id}
          className={`p-4 rounded-lg transition-all ${
            reminder.completed
              ? darkMode
                ? "bg-gray-700 opacity-60"
                : "bg-gray-100 opacity-60"
              : darkMode
              ? "bg-gray-700 hover:bg-gray-600"
              : "bg-gray-50 hover:bg-gray-100"
          } border ${
            reminder.important
              ? darkMode
                ? "border-red-600"
                : "border-red-200"
              : darkMode
              ? "border-gray-600"
              : "border-gray-200"
          }`}
          onDoubleClick={() => {
            if (!editingId) startEdit(reminder);
          }}
        >
          <div className="flex items-start gap-3">
            {/* Checkbox */}
            <input
              type="checkbox"
              checked={reminder.completed}
              onChange={() => toggleComplete(reminder)}
              className="mt-1 cursor-pointer w-5 h-5"
            />

            {/* Content */}
            <div className="flex-1 min-w-0">
              {editingId === reminder.id ? (
                <div className="flex gap-2">
                  <textarea
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className={`flex-1 px-3 py-1 rounded text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                      darkMode
                        ? "bg-gray-600 text-white"
                        : "bg-white text-gray-900"
                    }`}
                    rows="2"
                  />
                  <div className="flex gap-1">
                    <button
                      onClick={() => saveEdit(reminder.id)}
                      className="px-2 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
                    >
                      ✓
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="px-2 py-1 bg-gray-600 text-white text-sm rounded hover:bg-gray-700"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p className={`font-medium ${reminder.completed ? "line-through opacity-60" : ""} ${
                    darkMode ? "text-gray-100" : "text-gray-900"
                  }`}>
                    {reminder.important && "🔥 "} {reminder.text}
                  </p>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <span className="text-xs px-2 py-1 rounded bg-opacity-20 bg-indigo-500">
                      {getMoodEmoji(reminder.mood)} {reminder.mood}
                    </span>
                    {reminder.recurring !== "none" && (
                      <span className="text-xs px-2 py-1 rounded bg-opacity-20 bg-blue-500">
                        🔁 {reminder.recurring}
                      </span>
                    )}
                    {reminder.attachments && reminder.attachments.length > 0 && (
                      <span className="text-xs px-2 py-1 rounded bg-opacity-20 bg-green-500">
                        📎 {reminder.attachments.length} file(s)
                      </span>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Actions */}
            {!editingId && (
              <div className="flex gap-1">
                <button
                  onClick={() => startEdit(reminder)}
                  className={`p-2 rounded transition-all ${
                    darkMode
                      ? "hover:bg-gray-600"
                      : "hover:bg-gray-200"
                  }`}
                  title="Edit"
                >
                  ✏️
                </button>
                <button
                  onClick={() => snoozeReminder(reminder.id)}
                  className={`p-2 rounded transition-all ${
                    darkMode
                      ? "hover:bg-gray-600"
                      : "hover:bg-gray-200"
                  }`}
                  title="Snooze 5 min"
                >
                  💤
                </button>
                <button
                  onClick={() => deleteReminder(reminder.id)}
                  className={`p-2 rounded transition-all ${
                    darkMode
                      ? "hover:bg-red-900"
                      : "hover:bg-red-100"
                  }`}
                  title="Delete"
                >
                  🗑️
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ReminderList;
