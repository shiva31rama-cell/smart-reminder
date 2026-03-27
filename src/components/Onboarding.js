import React, { useState } from "react";
import axios from "axios";

const Onboarding = ({ onComplete, darkMode }) => {
  const [step, setStep] = useState(0);
  const [userData, setUserData] = useState({
    id: Date.now().toString(),
    domain: "",
    language: "English",
    mood: "Happy",
    voiceAssistant: false,
    permissions: {
      notifications: false,
      microphone: false,
      location: false
    }
  });

  const domains = [
    "Student",
    "Employee",
    "Labour",
    "Employer",
    "Business Owner",
    "Freelancer",
    "Homemaker",
    "Healthcare Worker",
    "Traveler",
    "Custom"
  ];

  const languages = ["English", "Telugu"];
  
  const moods = ["Happy", "Sad", "Angry", "Busy", "Lazy", "Stressed"];

  const steps = [
    {
      title: "Welcome to AI Smart Reminder! 🎉",
      description: "Let's personalize your experience",
      component: null
    },
    {
      title: "What's your domain?",
      description: "Select what best describes you",
      component: "domain"
    },
    {
      title: "Choose a language",
      description: "Select your preferred language",
      component: "language"
    },
    {
      title: "What's your mood today?",
      description: "This helps us give better suggestions",
      component: "mood"
    },
    {
      title: "Enable Voice Assistant? 🎤",
      description: "Quickly create reminders with voice",
      component: "voice"
    },
    {
      title: "Set Permissions",
      description: "Allow notifications, microphone, and location",
      component: "permissions"
    }
  ];

  const handleNext = async () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      // Save user to backend
      try {
        const response = await axios.post("http://localhost:5000/api/users", userData);
        onComplete(response.data);
      } catch (error) {
        console.error("Error saving user:", error);
        onComplete(userData);
      }
    }
  };

  const handlePrevious = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const updateUserData = (key, value) => {
    setUserData(prev => ({ ...prev, [key]: value }));
  };

  const updatePermission = (permission) => {
    setUserData(prev => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        [permission]: !prev.permissions[permission]
      }
    }));
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 transition-colors ${
      darkMode 
        ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900" 
        : "bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100"
    }`}>
      <div className={`w-full max-w-md shadow-2xl rounded-2xl p-8 transition-colors ${
        darkMode
          ? "bg-gray-800 border border-gray-700"
          : "bg-white"
      }`}>
        {/* Step Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((_, idx) => (
              <div
                key={idx}
                className={`h-2 flex-1 mx-1 rounded-full transition-colors ${
                  idx <= step
                    ? darkMode
                      ? "bg-indigo-500"
                      : "bg-indigo-600"
                    : darkMode
                    ? "bg-gray-700"
                    : "bg-gray-200"
                }`}
              ></div>
            ))}
          </div>
          <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
            Step {step + 1} of {steps.length}
          </p>
        </div>

        {/* Title */}
        <h2 className={`text-3xl font-bold mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}>
          {steps[step].title}
        </h2>
        <p className={`mb-8 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
          {steps[step].description}
        </p>

        {/* Content */}
        <div className="mb-8 min-h-32">
          {step === 0 && (
            <div className="text-center">
              <div className="text-6xl mb-4">📱</div>
              <p className={`text-lg ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                Smart reminders powered by AI. Let's get started!
              </p>
            </div>
          )}

          {step === 1 && (
            <div className="grid grid-cols-2 gap-3">
              {domains.map(domain => (
                <button
                  key={domain}
                  onClick={() => updateUserData("domain", domain)}
                  className={`p-3 rounded-lg font-medium transition-all ${
                    userData.domain === domain
                      ? darkMode
                        ? "bg-indigo-500 text-white border-2 border-indigo-400"
                        : "bg-indigo-600 text-white border-2 border-indigo-700"
                      : darkMode
                      ? "bg-gray-700 text-gray-300 hover:bg-gray-600 border border-gray-600"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300"
                  }`}
                >
                  {domain}
                </button>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3">
              {languages.map(lang => (
                <button
                  key={lang}
                  onClick={() => updateUserData("language", lang)}
                  className={`w-full p-4 rounded-lg font-medium transition-all text-left ${
                    userData.language === lang
                      ? darkMode
                        ? "bg-indigo-500 text-white border-2 border-indigo-400"
                        : "bg-indigo-600 text-white border-2 border-indigo-700"
                      : darkMode
                      ? "bg-gray-700 text-gray-300 hover:bg-gray-600 border border-gray-600"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300"
                  }`}
                >
                  {lang === "English" ? "🇬🇧 English" : "🇮🇳 Telugu"}
                </button>
              ))}
            </div>
          )}

          {step === 3 && (
            <div className="grid grid-cols-2 gap-3">
              {moods.map(mood => (
                <button
                  key={mood}
                  onClick={() => updateUserData("mood", mood)}
                  className={`p-3 rounded-lg font-medium transition-all text-center ${
                    userData.mood === mood
                      ? darkMode
                        ? "bg-indigo-500 text-white border-2 border-indigo-400"
                        : "bg-indigo-600 text-white border-2 border-indigo-700"
                      : darkMode
                      ? "bg-gray-700 text-gray-300 hover:bg-gray-600 border border-gray-600"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300"
                  }`}
                >
                  {getMoodEmoji(mood)} {mood}
                </button>
              ))}
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div className="flex items-center p-4 rounded-lg glass">
                <input
                  type="checkbox"
                  checked={userData.voiceAssistant}
                  onChange={() => updateUserData("voiceAssistant", !userData.voiceAssistant)}
                  className="mr-4 w-5 h-5"
                />
                <div>
                  <p className={`font-medium ${darkMode ? "text-white" : "text-gray-900"}`}>
                    Enable Voice Assistant
                  </p>
                  <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                    Create reminders by speaking
                  </p>
                </div>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              {["notifications", "microphone", "location"].map(perm => (
                <div key={perm} className={`flex items-center p-4 rounded-lg ${darkMode ? "bg-gray-700" : "bg-gray-100"}`}>
                  <input
                    type="checkbox"
                    checked={userData.permissions[perm]}
                    onChange={() => updatePermission(perm)}
                    className="mr-4 w-5 h-5"
                  />
                  <div>
                    <p className={`font-medium capitalize ${darkMode ? "text-white" : "text-gray-900"}`}>
                      {perm === "notifications" && "🔔 Notifications"}
                      {perm === "microphone" && "🎤 Microphone"}
                      {perm === "location" && "📍 Location"}
                    </p>
                    <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                      {perm === "notifications" && "Get reminder alerts"}
                      {perm === "microphone" && "Use voice features"}
                      {perm === "location" && "Location-based reminders"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-4">
          <button
            onClick={handlePrevious}
            disabled={step === 0}
            className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all ${
              step === 0
                ? darkMode
                  ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
                : darkMode
                ? "bg-gray-700 text-white hover:bg-gray-600"
                : "bg-gray-200 text-gray-900 hover:bg-gray-300"
            }`}
          >
            Back
          </button>
          <button
            onClick={handleNext}
            className={`flex-1 px-4 py-3 rounded-lg font-medium text-white transition-all ${
              darkMode
                ? "bg-indigo-500 hover:bg-indigo-600"
                : "bg-indigo-600 hover:bg-indigo-700"
            }`}
          >
            {step === steps.length - 1 ? "Get Started" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
};

function getMoodEmoji(mood) {
  const emojiMap = {
    Happy: "😊",
    Sad: "😢",
    Angry: "😠",
    Busy: "😤",
    Lazy: "😴",
    Stressed: "😰"
  };
  return emojiMap[mood] || "😐";
}

export default Onboarding;
