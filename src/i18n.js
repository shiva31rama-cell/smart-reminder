// Multi-language translation system
const translations = {
  en: {
    // Navigation & Headers
    appTitle: "Smart Reminder",
    dashboard: "Dashboard",
    myReminders: "My Reminders",
    settings: "Settings",
    profile: "Profile",
    logout: "Logout",
    switchLanguage: "Switch Language",

    // Dashboard
    todayReminders: "Today's Reminders",
    noReminders: "No reminders yet",
    createReminder: "Create a Reminder",
    allReminders: "All Reminders",
    completedReminders: "Completed",

    // Reminder Form
    reminderTitle: "Reminder",
    enterTask: "What do you need to remember?",
    enterDescription: "Add description...",
    selectMood: "How are you feeling?",
    selectDate: "Select due date",
    addFile: "Add file or image",
    recordVoice: "Record voice command",
    addReminder: "Add Reminder",
    updateReminder: "Update Reminder",
    createNew: "Create New",
    quickAdd: "Quick Add",

    // Moods
    happy: "Happy 😊",
    sad: "Sad 💙",
    angry: "Angry 😠",
    busy: "Busy ⏰",
    lazy: "Lazy 😴",
    stressed: "Stressed 😰",
    neutral: "Neutral 😐",

    // Suggestions
    suggestions: "AI Suggestions",
    moodSuggestion: "Suggestion",
    recommendedMusic: "Recommended Music",
    musicPlaylist: "Playlist",

    // Actions
    edit: "Edit",
    delete: "Delete",
    complete: "Mark Complete",
    snooze: "Snooze",
    snoozeFor: "Snooze for",
    minutes: "minutes",
    share: "Share",
    download: "Download",
    upload: "Upload",
    cancel: "Cancel",
    save: "Save",
    done: "Done",

    // Timer & Countdown
    timeLeft: "Time left",
    dueToday: "Due today",
    overdue: "Overdue",
    dueTomorrow: "Due tomorrow",

    // Features
    aiMode: "AI Mode",
    manualMode: "Manual Mode",
    autoTag: "Auto-tag important",
    voiceAssistant: "Voice Assistant",
    darkMode: "Dark Mode",
    lightMode: "Light Mode",
    automationRules: "Automation Rules",

    // Status Messages
    reminderAdded: "Reminder added successfully!",
    reminderUpdated: "Reminder updated!",
    reminderDeleted: "Reminder deleted!",
    reminderCompleted: "Reminder marked complete!",
    snoozed: "Reminder snoozed!",
    errorAdding: "Error adding reminder",
    errorUpdating: "Error updating reminder",
    errorDeleting: "Error deleting reminder",
    loading: "Loading...",
    saving: "Saving...",

    // Music
    play: "Play",
    pause: "Pause",
    next: "Next",
    previous: "Previous",
    volume: "Volume",
    song: "Song",
    artist: "Artist",
    album: "Album",

    // Voice Commands
    voiceCommand: "Voice Command",
    listening: "Listening...",
    startVoiceCommand: "Start Voice Command",
    stopVoiceCommand: "Stop",

    // User Profile
    userName: "User Name",
    email: "Email",
    password: "Password",
    language: "Language",
    timezone: "Timezone",
    theme: "Theme",
    notifications: "Notifications",
    privacy: "Privacy Settings",

    // Empty States
    noTasksYet: "No tasks yet. Create your first reminder!",
    noCompletedTasks: "You haven't completed any tasks yet.",
    startByAdding: "Start by adding a new reminder"
  },

  te: {
    // Navigation & Headers
    appTitle: "స్మార్ట్ రిమైండర్",
    dashboard: "డ్యాష్‌బోర్డ్",
    myReminders: "నా రిమైండర్‌లు",
    settings: "సెట్టింగ్‌లు",
    profile: "ప్రొఫైల్",
    logout: "లాగ్‌అవుట్",
    switchLanguage: "భాషను మార్చండి",

    // Dashboard
    todayReminders: "ఈ రోజის రిమైండర్‌లు",
    noReminders: "ఇంకా రిమైండర్‌లు లేవు",
    createReminder: "రిమైండర్ సృష్టించండి",
    allReminders: "అన్ని రిమైండర్‌లు",
    completedReminders: "పూర్తయినవి",

    // Reminder Form
    reminderTitle: "రిమైండర్",
    enterTask: "మీరు ఏమి గుర్తుకు ఉంచాలనుకుంటున్నారు?",
    enterDescription: "వివరణ జోడించండి...",
    selectMood: "మీరు ఎలా అనుభూతి చెందుతున్నారు?",
    selectDate: "తేదీ ఎంచుకోండి",
    addFile: "ఫైల్ లేదా చిత్రం జోడించండి",
    recordVoice: "వాయిస్ ఆదేశం రికార్డ్ చేయండి",
    addReminder: "రిమైండర్ జోడించండి",
    updateReminder: "రిమైండర్‌ను నవీకరించండి",
    createNew: "కొత్తది సృష్టించండి",
    quickAdd: "త్వరిత జోడించు",

    // Moods
    happy: "సంతోషించిన 😊",
    sad: "దుഃఖ ఆన 💙",
    angry: "కోపం 😠",
    busy: "బిజీ ⏰",
    lazy: "సోమరి 😴",
    stressed: "ఒత్తిడిలో 😰",
    neutral: "నిర్పక్ష 😐",

    // Suggestions
    suggestions: "AI సలహాలు",
    moodSuggestion: "సలహా",
    recommendedMusic: "సిఫారసు చేసిన సంగీతం",
    musicPlaylist: "ప్లేలిస్ట్",

    // Actions
    edit: "సవరించు",
    delete: "తొలగించు",
    complete: "పూర్తిగా గుర్తించండి",
    snooze: "స్నూజ్",
    snoozeFor: "కోసం స్నూజ్ చేయండి",
    minutes: "నిమిషాలు",
    share: "భాగస్వామ్యం చేయండి",
    download: "డౌన్‌లోడ్ చేయండి",
    upload: "అప్‌లోడ్ చేయండి",
    cancel: "రద్దు చేయండి",
    save: "సংరক్షించండి",
    done: "చేసిన",

    // Timer & Countdown
    timeLeft: "మిగిలిన సమయం",
    dueToday: "ఈ రోజు చేయవలసి ఉంది",
    overdue: "గడువు దాటిపోయింది",
    dueTomorrow: "రేపు చేయవలసి ఉంది",

    // Features
    aiMode: "AI మోడ్",
    manualMode: "మానువల్ మోడ్",
    autoTag: "ఆటో-ట్యాగ్ ముఖ్యమైనది",
    voiceAssistant: "వాయిస్ సహాయకుడు",
    darkMode: "గాఢ మోడ్",
    lightMode: "లైట్ మోడ్",
    automationRules: "ఆటోమేషన్ నియమాలు",

    // Status Messages
    reminderAdded: "రిమైండర్ విజయవంతంగా జోడించబడింది!",
    reminderUpdated: "రిమైండర్ నవీకరించబడింది!",
    reminderDeleted: "రిమైండర్ తొలగించబడింది!",
    reminderCompleted: "రిమైండర్ పూర్తయైనదిగా గుర్తించబడింది!",
    snoozed: "రిమైండర్ స్నూజ్ చేయబడింది!",
    errorAdding: "రిమైండర్ జోడించడంలో ఎర్రర్",
    errorUpdating: "రిమైండర్‌ను నవీకరించడంలో ఎర్రర్",
    errorDeleting: "రిమైండర్‌ను తొలగించడంలో ఎర్రర్",
    loading: "లోడ్ చేస్తోంది...",
    saving: "సేవ్ చేస్తోంది...",

    // Music
    play: "ప్లే చేయండి",
    pause: "పాజ్ చేయండి",
    next: "తర్వాత",
    previous: "మునుపటి",
    volume: "వాల్యూమ్",
    song: "పాట",
    artist: "కళాకారుడు",
    album: "ఆల్బమ్",

    // Voice Commands
    voiceCommand: "వాయిస్ ఆదేశం",
    listening: "వినుట జరుగుతోంది...",
    startVoiceCommand: "వాయిస్ ఆదేశం ప్రారంభించండి",
    stopVoiceCommand: "ఆపు",

    // User Profile
    userName: "వినియోగదారు పేరు",
    email: "ఇమెయిల్",
    password: "పాస్‌వర్డ్",
    language: "భాష",
    timezone: "టైమ్‌జోన్",
    theme: "థీమ్",
    notifications: "ప్రకటనలు",
    privacy: "గోప్యతా సెట్టింగ్‌లు",

    // Empty States
    noTasksYet: "ఇంకా టాస్కులు లేవు. మీ మొదటి రిమైండర్ సృష్టించండి!",
    noCompletedTasks: "మీరు ఇంకా ఏ టాస్కులను పూర్తి చేయలేదు.",
    startByAdding: "కొత్త రిమైండర్ జోడించడం ద్వారా ప్రారంభించండి"
  }
};

// Function to get translation
export const getTranslation = (key, language = 'en') => {
  return translations[language]?.[key] || translations.en[key] || key;
};

// Function to translate an object
export const translateObject = (obj, language = 'en') => {
  const translated = {};
  for (const key in obj) {
    translated[key] = getTranslation(obj[key], language);
  }
  return translated;
};

export default translations;
