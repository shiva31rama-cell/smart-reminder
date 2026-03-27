// API service wrapper
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const api = {
  // User endpoints
  createUser: (userData) => 
    fetch(`${API_URL}/api/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData)
    }).then(r => r.json()),

  getUser: (userId) => 
    fetch(`${API_URL}/api/users/${userId}`).then(r => r.json()),

  updateMood: (userId, mood) => 
    fetch(`${API_URL}/api/users/${userId}/mood`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mood })
    }).then(r => r.json()),

  // Reminder endpoints
  createReminder: (reminderData) => 
    fetch(`${API_URL}/api/reminders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(reminderData)
    }).then(r => r.json()),

  getReminders: (userId) => 
    fetch(`${API_URL}/api/reminders/${userId}`).then(r => r.json()),

  getTodayReminders: (userId) => 
    fetch(`${API_URL}/api/reminders/${userId}/today`).then(r => r.json()),

  updateReminder: (reminderId, updateData) => 
    fetch(`${API_URL}/api/reminders/${reminderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updateData)
    }).then(r => r.json()),

  deleteReminder: (reminderId) => 
    fetch(`${API_URL}/api/reminders/${reminderId}`, {
      method: "DELETE"
    }).then(r => r.json()),

  snoozeReminder: (reminderId, minutes = 5) => 
    fetch(`${API_URL}/api/reminders/${reminderId}/snooze`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ minutes })
    }).then(r => r.json())
};

export default api;
