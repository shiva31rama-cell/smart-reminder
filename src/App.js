import React, { useState, useEffect } from "react";
import "./index.css";
import Onboarding from "./components/Onboarding";
import Dashboard from "./components/Dashboard";
import translations, { getTranslation } from "./i18n";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    const savedUser = localStorage.getItem("smartReminderUser");
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      // Load saved language preference
      const savedLanguage = userData.language || localStorage.getItem("language") || "en";
      setLanguage(savedLanguage);
    }
    setLoading(false);

    // Check for saved dark mode preference
    if (localStorage.getItem("darkMode") === "true") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const handleOnboardingComplete = (userData) => {
    const userWithLanguage = { ...userData, language };
    setUser(userWithLanguage);
    localStorage.setItem("smartReminderUser", JSON.stringify(userWithLanguage));
    localStorage.setItem("language", language);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("darkMode", "true");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("darkMode", "false");
    }
  };

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
    localStorage.setItem("language", newLanguage);
    if (user) {
      const updatedUser = { ...user, language: newLanguage };
      setUser(updatedUser);
      localStorage.setItem("smartReminderUser", JSON.stringify(updatedUser));
    }
  };

  const t = (key) => getTranslation(key, language);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-gray-900 dark:to-gray-800">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">{t('loading')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors ${darkMode ? "dark bg-gray-900" : "bg-gray-50"}`}>
      {!user ? (
        <Onboarding 
          onComplete={handleOnboardingComplete} 
          darkMode={darkMode} 
          language={language}
          changeLanguage={changeLanguage}
          t={t}
        />
      ) : (
        <Dashboard 
          user={user} 
          setUser={setUser} 
          darkMode={darkMode} 
          toggleDarkMode={toggleDarkMode}
          language={language}
          changeLanguage={changeLanguage}
          t={t}
        />
      )}
    </div>
  );
}

export default App;
