# Smart Reminder

A React-based reminder application prototype with a personalised onboarding flow, reminder dashboard, mood selection, language preferences, voice-input components, and light/dark appearance.

> **Current status: frontend prototype; backend integration is incomplete.** The default branch contains the React client only. It does not contain the Node.js/Express backend or a connected hosted database. Several dashboard requests currently target `http://localhost:5000`, so those functions will not work on another machine until a compatible backend is implemented and configured.

## Implemented in the current frontend

- Onboarding for user type, language, mood, voice-assistant preference, and permissions
- English and Telugu language resources
- Light/dark appearance preference
- Reminder creation and list components
- Mood panel and contextual suggestion components
- Voice-recognition hook
- Local browser storage for the onboarding profile and preferences
- API helper functions for the planned user and reminder endpoints

## Technology

- React 18
- Create React App / `react-scripts`
- Tailwind CSS
- Axios and browser Fetch API

## Repository structure

```text
smart-reminder/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Dashboard.js
│   │   ├── Onboarding.js
│   │   ├── ReminderInput.js
│   │   ├── ReminderList.js
│   │   ├── MoodPanel.js
│   │   ├── SmartSuggestions.js
│   │   └── voice / music / mode components
│   ├── context/
│   ├── hooks/
│   ├── utils/
│   │   └── api.js
│   ├── App.js
│   ├── i18n.js
│   └── index.js
├── package.json
└── README.md
```

## Run the frontend locally

Requirements: Node.js and npm.

```bash
git clone https://github.com/shiva31rama-cell/smart-reminder.git
cd smart-reminder
npm install
npm start
```

The development server normally opens at `http://localhost:3000`.

Create a production build:

```bash
npm run build
```

## Backend contract still required

The frontend expects a backend on port `5000`. The current client references endpoints for:

| Resource | Expected operations |
| --- | --- |
| Users | Create and retrieve user; update mood and AI mode |
| Reminders | Create, list, list today's reminders, update, delete, and snooze |

The backend repository/service is not included here. Before claiming the product is full-stack, implement and test these routes, configure the API base URL through an environment variable, remove hard-coded localhost URLs, and connect persistent storage.

## Known limitations

- Local browser storage is not account authentication or cloud synchronisation.
- A localhost API URL is not a deployable production endpoint.
- Notification delivery, location-triggered reminders, and reliable background scheduling require browser/platform permissions and additional implementation.
- Voice recognition support varies by browser and must be tested on supported devices.
- The AI mode control is not proof of a working AI service; connect and validate a real backend provider before describing it as AI-powered in a production portfolio.

## Next engineering milestones

1. Add a documented backend service with validation, authentication, and database persistence.
2. Centralise API requests and make the base URL configurable.
3. Add loading, empty, offline, and error states for every API-backed screen.
4. Add tests for reminder lifecycle, access control, and timezone/date handling.
5. Verify notification and voice features on real mobile browsers.

Do not store credentials, private API keys, or real user data in this repository.
