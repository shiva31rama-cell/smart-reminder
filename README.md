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
│   ├── components/       # Onboarding, dashboard, reminders, mood, voice and music UI
│   ├── context/          # Shared language context
│   ├── hooks/            # Browser storage and voice-recognition hooks
│   ├── utils/            # API helpers and translations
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

## How the current prototype works

1. The application loads the React entry point and renders the main app.
2. The onboarding flow collects display preferences such as language, mood, and appearance.
3. Browser storage keeps selected local preferences on the same device.
4. Dashboard components display reminder inputs, reminder lists, mood information, and contextual suggestions.
5. Voice input is handled through a browser capability when supported.
6. API helper functions describe the planned backend boundary, but the backend service is not present in this repository.

## Backend contract still required

The frontend expects a backend on port `5000`. The current client references endpoints for:

| Resource | Expected operations |
| --- | --- |
| Users | Create and retrieve user; update mood and assistant mode |
| Reminders | Create, list, list today's reminders, update, delete, and snooze |

The backend repository/service is not included here. Before describing the product as full-stack, implement and test these routes, configure the API base URL through an environment variable, remove hard-coded localhost URLs, and connect persistent storage.

## Interview walkthrough

A simple explanation to practise:

> “Smart Reminder is a React frontend prototype for creating and viewing reminders. I separated the interface into components for onboarding, the dashboard, reminder entry and lists, mood preferences, and supporting features. I used React state and browser storage for local preferences, and created API helper functions for a future backend integration. The server and persistent database are not yet included, so I describe this honestly as a frontend prototype.”

Questions you should be able to answer:

- **Why use components?** They keep individual interface responsibilities separate and make the UI easier to update.
- **What does local storage do here?** It remembers selected preferences in the browser on that device; it is not user authentication or cloud persistence.
- **What is the voice hook for?** It wraps browser speech-recognition behavior where the browser supports it.
- **What is still needed for a complete product?** A backend with validation, authentication, database persistence, configurable API URLs, error states, and tests.
- **How would you test reminder behavior?** Test creation, empty input, editing, deletion, snoozing, date/time boundaries, refresh persistence, and offline/API failure states.

See [`docs/PROJECT_AND_INTERVIEW_GUIDE.md`](docs/PROJECT_AND_INTERVIEW_GUIDE.md) for the detailed workflow, limitations, and practice answers.

## Known limitations

- Local browser storage is not account authentication or cloud synchronisation.
- A localhost API URL is not a deployable production endpoint.
- Notification delivery, location-triggered reminders, and reliable background scheduling require browser/platform permissions and additional implementation.
- Voice recognition support varies by browser and must be tested on supported devices.
- The assistant-mode control is a UI preference, not proof of a connected assistant service.

## Next engineering milestones

1. Add a documented backend service with validation, authentication, and database persistence.
2. Centralise API requests and make the base URL configurable.
3. Add loading, empty, offline, and error states for every API-backed screen.
4. Add tests for reminder lifecycle, access control, and timezone/date handling.
5. Verify notification and voice features on real mobile browsers.

Do not store credentials, private API keys, or real user data in this repository.
