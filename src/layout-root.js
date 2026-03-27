import React, { useEffect } from "react";

export default function rootLayout({ children }) {
  useEffect(() => {
    // Gesture support: Double-click to add reminder
    document.addEventListener("dblclick", (e) => {
      const reminderInput = document.querySelector("textarea[placeholder*='Quick']");
      if (reminderInput) {
        reminderInput.focus();
        reminderInput.style.boxShadow = "0 0 0 3px rgba(99, 102, 241, 0.5)";
        setTimeout(() => {
          reminderInput.style.boxShadow = "";
        }, 500);
      }
    });

    // Long press for voice input
    let pressTimer = null;
    const longPressHandler = () => {
      pressTimer = setTimeout(() => {
        const voiceBtn = document.querySelector("button[title*='Voice']");
        if (voiceBtn) {
          voiceBtn.click();
          voiceBtn.style.transform = "scale(0.95)";
          setTimeout(() => {
            voiceBtn.style.transform = "";
          }, 100);
        }
      }, 500);
    };

    document.addEventListener("mousedown", longPressHandler);
    document.addEventListener("mouseup", () => clearTimeout(pressTimer));
    document.addEventListener("mouseleave", () => clearTimeout(pressTimer));

    return () => {
      document.removeEventListener("mousedown", longPressHandler);
      document.removeEventListener("mouseup", () => clearTimeout(pressTimer));
    };
  }, []);

  return children;
}
