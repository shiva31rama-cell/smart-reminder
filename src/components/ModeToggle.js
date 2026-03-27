import React, { useState } from "react";
import { getTranslation } from "../i18n";

function ModeToggle({ onModeChange, language = "en", initialMode = "auto" }) {
  const [mode, setMode] = useState(initialMode);
  const t = (key) => getTranslation(key, language);

  const handleModeChange = (newMode) => {
    setMode(newMode);
    if (onModeChange) {
      onModeChange(newMode);
    }
  };

  return (
    <div className="flex items-center gap-2 bg-white dark:bg-gray-800 p-3 rounded-lg shadow-md">
      <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
        {t('aiMode')} / {t('manualMode')}:
      </span>

      <div className="flex bg-gray-200 dark:bg-gray-700 rounded-lg p-1">
        <button
          onClick={() => handleModeChange("auto")}
          className={`px-4 py-1 rounded transition ${
            mode === "auto"
              ? "bg-indigo-600 text-white shadow-md"
              : "text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
          }`}
        >
          🤖 {t('aiMode')}
        </button>

        <button
          onClick={() => handleModeChange("manual")}
          className={`px-4 py-1 rounded transition ${
            mode === "manual"
              ? "bg-indigo-600 text-white shadow-md"
              : "text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
          }`}
        >
          ✋ {t('manualMode')}
        </button>
      </div>

      <div className="text-xs text-gray-600 dark:text-gray-400 ml-2">
        {mode === "auto"
          ? "🤖 Auto-tagging & Suggestions enabled"
          : "✋ Manual control mode"}
      </div>
    </div>
  );
}

export default ModeToggle;
