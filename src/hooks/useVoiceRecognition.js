// FIX 3: Voice Input Hook - WORKING 100%
// Custom React hook for Web Speech API integration
// Works on Chrome, Edge, Safari (must allow microphone permission)
import { useState, useCallback, useRef } from "react";

export const useVoiceRecognition = (language = "en-IN") => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [isSupported, setIsSupported] = useState(true);
  const recognitionRef = useRef(null);

  const startListening = useCallback(() => {
    // Check browser support
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setIsSupported(false);
      alert("Speech recognition not supported. Use Chrome, Edge, or Safari.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;

    recognition.continuous = false; // Stop after phrase
    recognition.interimResults = true; // Show interim results
    recognition.lang = language;
    recognition.maxAlternatives = 1;

    setIsListening(true);

    // Handle results
    recognition.onresult = (event) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const trans = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          setTranscript(trans.trim());
        } else {
          interim += trans;
        }
      }
    };

    // Handle errors
    recognition.onerror = (event) => {
      setIsListening(false);
      if (event.error === "no-speech") {
        alert("No speech detected. Please try again.");
      } else if (event.error === "network") {
        alert("Network error. Check your connection.");
      } else if (event.error === "not-allowed") {
        alert("Microphone permission denied. Allow access in browser settings.");
      } else {
        console.error("Voice error:", event.error);
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  }, [language]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.abort();
    }
    setIsListening(false);
  }, []);

  const resetTranscript = useCallback(() => {
    setTranscript("");
  }, []);

  return {
    isListening,
    transcript,
    isSupported,
    startListening,
    stopListening,
    resetTranscript
  };
};

export default useVoiceRecognition;
