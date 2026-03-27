// Language translation dictionary
const translations = {
  en: {
    welcome: "Welcome to AI Smart Reminder!",
    dashboard: "Dashboard",
    addReminder: "Add Reminder",
    today: "Today's Reminders",
    allReminders: "All Reminders",
    mood: "Mood",
    suggestions: "Smart Suggestions",
    music: "Mood Music",
    settings: "Settings",
    logout: "Logout",
    completed: "Completed",
    snoozed: "Snoozed",
    deleted: "Deleted",
    aiMode: "AI Mode",
    manualMode: "Manual Mode",
    darkMode: "Dark Mode",
    lightMode: "Light Mode"
  },
  te: {
    welcome: "AI స్మార్ట్ రిమైండర్‌కు స్వాగతం!",
    dashboard: "డ్యాష్‌బోర్డ్",
    addReminder: "రిమైండర్ జోడించండి",
    today: "ఈ రోజు రిమైండర్‌లు",
    allReminders: "అన్ని రిమైండర్‌లు",
    mood: "మానసిక స్థితి",
    suggestions: "స్మార్ట్ సూచనలు",
    music: "మానసిక సంగీతం",
    settings: "సెట్టింగ్‌లు",
    logout: "లాగ్ఆఉట్",
    completed: "పూర్తి చేసారు",
    snoozed: "పాటవేయబడింది",
    deleted: "తొలగించారు",
    aiMode: "AI మోడ్",
    manualMode: "మాన్యువల్ మోడ్",
    darkMode: "చీకటి మోడ్",
    lightMode: "లైట్ మోడ్"
  }
};

export const getTranslation = (key, language = "en") => {
  return translations[language]?.[key] || translations.en[key] || key;
};

export default translations;
