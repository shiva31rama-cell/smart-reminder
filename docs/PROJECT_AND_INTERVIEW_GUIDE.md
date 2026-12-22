# Smart Reminder — Project and Interview Guide

## 1. Explain the project in plain language

Smart Reminder is a frontend prototype for a reminder experience. A user can move through an onboarding flow, set display preferences, and use interface components intended for reminder entry, reminder lists, mood context, and voice input.

The repository currently contains the React client only. It is not a complete full-stack reminder service because the Node.js/Express backend and persistent cloud database are not present here.

A truthful 30-second introduction:

> “I developed a React frontend prototype for a personal reminder experience. I divided the interface into onboarding, dashboard, reminder entry/list, mood, and supporting components. I use browser storage for local preferences and browser speech recognition where available. The API helper layer shows how the frontend is intended to communicate with a backend, but backend persistence and production notification delivery are still future work.”

## 2. Technology and why it is used

| Technology | Role in this repository |
| --- | --- |
| React 18 | Component-based user interface |
| Create React App / react-scripts | Development server and frontend build |
| JavaScript | Application and component logic |
| Tailwind CSS | Utility-based styling |
| Axios / Fetch | HTTP request helpers for the planned API |
| Browser local storage | Remember local preferences |
| Web Speech API (through a hook) | Voice input in supported browsers |

The root repository does not include a backend runtime, database schema, or a deployed API service.

## 3. Current user flow

1. The browser loads the React application.
2. The onboarding components collect preferences such as language, mood, user type, and appearance.
3. Shared context and component state help the UI display the selected preferences.
4. The browser-storage hook persists supported preference values on the same device.
5. Dashboard components present reminder entry and list experiences alongside mood and suggestion panels.
6. The voice-recognition hook uses browser speech capabilities when available.
7. API helpers form a planned boundary for operations such as creating and retrieving users/reminders. Requests to localhost:5000 need a compatible backend and are not portable as configured.

## 4. Repository structure

- `src/components/`: visual features such as onboarding, dashboard, reminders, mood, suggestions, voice and music.
- `src/context/`: shared language context.
- `src/hooks/`: reusable browser-storage and voice-recognition behavior.
- `src/utils/`: API helpers and translation utilities.
- `src/App.js`: application composition.
- `src/index.js`: frontend entry point.

## 5. Run and demonstrate

```bash
npm install
npm start
```

Open the local development URL printed by Create React App (normally `http://localhost:3000`).

For a production bundle:

```bash
npm run build
```

During a demonstration, show the onboarding/preferences flow, change the language or theme, explain what is saved locally, and walk through the reminder UI. Do not present backend-dependent operations as working unless a real backend has been separately implemented and tested.

## 6. Interview questions

**Why did you split the UI into components?**  
Each screen or feature has a clear responsibility. It makes the code easier to understand, test, and update than placing the whole interface in one component.

**What is the difference between state and local storage?**  
React state controls what is rendered during the current app session. Local storage persists selected values in the browser across reloads, but only on that browser/device.

**Does this repository have user accounts?**  
No verified account/authentication backend is included in the repository.

**Does the reminder data sync across devices?**  
No. A server-side API and database are needed for cross-device persistence.

**How would you implement notifications?**  
Add a backend scheduler or platform-supported notification mechanism, request browser/device permission, handle time zones and delivery failures, and test background behavior. Browser timers alone are not reliable when a page is closed.

**What would you improve first?**  
Remove hard-coded localhost URLs, define and document an API contract, implement authenticated backend routes and database persistence, then add UI loading/error states and tests for the reminder lifecycle.

## 7. Honest project boundaries

- This is a frontend prototype, not a finished full-stack product.
- Local storage is not secure cloud storage.
- Voice recognition is browser-dependent.
- Notification delivery, background scheduling, and location triggers need further work.
- The assistant-mode setting is not evidence of a connected AI or assistant backend.
- The current API helpers should not be described as a working server integration.

A strong interview answer explains what is implemented, what was deliberately kept local, what is incomplete, and how the next engineering step would be designed.
