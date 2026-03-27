/**
 * FIX 4: Global Language Context
 * Manages language state globally across entire app
 * Supports: en (English), te (Telugu)
 */

import React, { createContext, useState, useCallback } from "react";

export const LangContext = createContext();

export const LangProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    // Load from localStorage or default to "en"
    const saved = localStorage.getItem("selectedLanguage");
    return saved || "en";
  });

  // Change language and persist to localStorage
  const changeLang = useCallback((newLang) => {
    setLang(newLang);
    localStorage.setItem("selectedLanguage", newLang);
  }, []);

  // Translation dictionary
  const translations = {
    en: {
      appTitle: "Smart Reminder Pro",
      addReminder: "Add Reminder",
      enterText: "Enter reminder text...",
      selectMood: "Select Mood",
      aiMode: "AI Mode",
      manualMode: "Manual Mode",
      createReminder: "Create Reminder",
      todayReminders: "Today's Reminders",
      allReminders: "All Reminders",
      editReminder: "Edit Reminder",
      deleteReminder: "Delete Reminder",
      completeReminder: "Mark Complete",
      aiSuggestion: "AI Suggestion",
      music: "Music",
      upload: "Upload File",
      voiceInput: "Voice Input",
      language: "Language",
      theme: "Theme",
      statistics: "Statistics",
      loading: "Loading...",
      error: "Error",
      success: "Success",
      noReminders: "No reminders yet",
      enterDescription: "Enter description...",
      selectDueDate: "Select due date",
      cancel: "Cancel",
      save: "Save",
      delete: "Delete",
      close: "Close",
      important: "Important",
      completed: "Completed",
      pending: "Pending",
      snooze: "Snooze",
      happy: "Happy",
      sad: "Sad",
      angry: "Angry",
      busy: "Busy",
      lazy: "Lazy",
      stressed: "Stressed"
    },
    te: {
      appTitle: "స్మార్ట్ రిమైండర్ ప్రో",
      addReminder: "రిమైండర్ జోడించండి",
      enterText: "రిమైండర్ టెక్స్ట్ నమోదు చేయండి...",
      selectMood: "మానసిక స్థితిని ఎంచుకోండి",
      aiMode: "AI మోడ్",
      manualMode: "మానవ మోడ్",
      createReminder: "రిమైండర్ సృష్టించండి",
      todayReminders: "ఈ రోజు రిమైండర్‌లు",
      allReminders: "అన్ని రిమైండర్‌లు",
      editReminder: "రిమైండర్ సవరించండి",
      deleteReminder: "రిమైండర్ కూ away",
      completeReminder: "పూర్తిగా గుర్తించండి",
      aiSuggestion: "AI సూచన",
      music: "సంగీతం",
      upload: "ఫైల్ అప్‌లోడ్ చేయండి",
      voiceInput: "వాయిస్ ఇన్‌పుట్",
      language: "భాష",
      theme: "థీమ్",
      statistics: "గణాంకాలు",
      loading: "లోడ్ చేస్తోంది...",
      error: "లోపం",
      success: "విజయం",
      noReminders: "ఇంకా రిమైండర్‌లు లేవు",
      enterDescription: "వివరణ నమోదు చేయండి...",
      selectDueDate: "గడ్జ తేదీని ఎంచుకోండి",
      cancel: "రద్దు",
      save: "భద్రపరచు",
      delete: "కూ away",
      close: "మూసివేయండి",
      important: "ముఖ్యమైన",
      completed: "పూర్తయైన",
      pending: "పెండింగ్",
      snooze: "చిరిగిపోइ",
      happy: "సంతోషం",
      sad: "విచారం",
      angry: "కోపం",
      busy: "బిజీ",
      lazy: "సోమరి",
      stressed: "ఒత్తెచన"
    }
  };

  const getValue = useCallback(
    (key) => {
      return translations[lang]?.[key] || translations.en[key] || key;
    },
    [lang]
  );

  const value = {
    lang,
    changeLang,
    t: getValue,
    translations
  };

  return (
    <LangContext.Provider value={value}>{children}</LangContext.Provider>
  );
};

export default LangContext;
