# Notification Dashboard

A React + Vite frontend that fetches and displays notifications from the evaluation service, with a filterable priority view. Built with Material UI.

## Project structure

```
notification-app/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx            # Top app bar with page tabs + refresh
│   │   ├── NotificationCard.jsx  # Single notification card (message, type, timestamp, NEW badge)
│   │   ├── FilterBar.jsx         # Event / Result / Placement filters + Top 5 toggle
│   │   └── StatusState.jsx       # Loading skeletons, error alert, empty state
│   ├── pages/
│   │   ├── AllNotifications.jsx      # Page 1 — shows every notification
│   │   └── PriorityNotifications.jsx # Page 2 — filtered / Top 5 latest view
│   ├── services/
│   │   └── notificationService.js  # Axios client + API call + response normalizing
│   ├── theme/
│   │   └── theme.js               # MUI theme (palette, typography, component overrides)
│   ├── utils/
│   │   └── notificationUtils.js   # Timestamp formatting, "is this new?", type → color mapping
│   ├── App.jsx                    # Routes + shared data-fetching state
│   ├── main.jsx                   # Entry point (ThemeProvider, Router)
│   └── index.css
├── .env.example
├── index.html
├── package.json
└── README.md
```

## Features

- **All Notifications page** — every notification fetched from the API, newest first.
- **Priority page** — filter by Event, Result, and Placement (dropdowns are built from whatever values actually exist in the data), or flip a switch to instantly see the 5 most recent notifications instead.
- Each notification card shows its **message**, a **type** chip (success / error / warning / info, color-coded), and a **relative timestamp** ("40 min ago", "3 hr ago", or a full date for older items).
- **New notifications are highlighted** — a warm amber background, a colored left-edge accent, and a "NEW" chip. A notification counts as new if the API marks it as unread, or otherwise if it arrived in the last 24 hours (easy to change in `src/utils/notificationUtils.js`).
- Loading skeletons, a retry-able error banner, and an empty state — so the UI never just looks broken or blank.
- Fully responsive, from a 1280px desktop down to a 390px phone screen.

## How to run

```bash
npm install
npm start
```

(`npm start` is an alias for `npm run dev`; both work.) The app opens at `http://localhost:5173`.

To build for production:

```bash
npm run build
npm run preview   # serves the production build locally to double-check it
```

## API integration

### Where it's configured

`src/services/notificationService.js` is the only file that talks to the network. The base URL comes from an environment variable:

```bash
cp .env.example .env
```

```
VITE_API_BASE_URL=http://4.224.186.213/evaluation-service/notifications
VITE_API_TOKEN=
```

**Important — about VITE_API_TOKEN:** while building this, a direct request to the given URL returned `401 Unauthorized`, which means the live service expects some form of authentication (an API key, bearer token, or session cookie) that wasn't included in the brief. The app is built to handle that gracefully:

- If the request fails with 401/403, the UI shows a clear message instead of a blank screen, with a **Retry** button.
- If you have a token, paste it into `.env` as `VITE_API_TOKEN` and it's automatically sent as `Authorization: Bearer <token>` on every request — no code changes needed.
- If the auth scheme turns out to be something else (a custom header, an API key query param, etc.), that's a one-line change in the `client.interceptors.request.use(...)` block in `notificationService.js`.

### How the call is made

```js
const response = await client.get("");          // axios GET to VITE_API_BASE_URL
const list = extractList(response.data);         // unwraps array / {data:[]} / {content:[]} / etc.
return list.map(normalizeNotification).sort(...) // consistent field names, newest first
```

### How data is stored in state

`App.jsx` owns the single source of truth:

```js
const [notifications, setNotifications] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);
```

It fetches once on mount and passes `notifications` / `loading` / `error` / `onRetry` down as props to whichever page is active, so both pages always show the same data without fetching twice. The refresh button in the navbar re-runs the same fetch function.

### How filtering works

`PriorityNotifications.jsx` keeps its own local `filters` state (`{ event, result, placement }`, each defaulting to `"all"`) and a `viewMode` state (`"filtered"` or `"top5"`). The dropdown options aren't hardcoded — they're computed from the live notification list with `uniqueValues()`, so they always match whatever the API actually returns. When `viewMode` is `"top5"`, filters are ignored (and visibly disabled) and the page just shows the 5 most recent items.

## Field names the app expects

Since the live API couldn't be reached to confirm its exact schema, `normalizeNotification()` is written defensively and accepts several common naming variants per field:

| App field | Accepts any of |
|---|---|
| message | `message`, `msg`, `content`, `body`, `description` |
| type | `type`, `notificationType`, `category` |
| timestamp | `timestamp`, `createdAt`, `created_at`, `time`, `date`, `sentAt` |
| event | `event`, `eventName`, `eventType` |
| result | `result`, `status`, `outcome` |
| placement | `placement`, `company`, `placementDrive` |

If the real response uses different field names than all of these, only `notificationService.js` needs a small update — the rest of the app is unaffected.

## Test case — sample API response and expected UI output

**Sample input** (what `fetchNotifications()` would receive):

```json
[
  {
    "id": 1,
    "message": "Your application to TCS Digital has moved to the next round.",
    "type": "success",
    "event": "Application Update",
    "result": "Shortlisted",
    "placement": "TCS Digital",
    "timestamp": "2026-06-17T05:30:04Z"
  },
  {
    "id": 2,
    "message": "Your resume failed the ATS screening for this role.",
    "type": "error",
    "event": "Application Update",
    "result": "Rejected",
    "placement": "Wipro",
    "timestamp": "2026-06-17T02:35:00Z"
  }
]
```

**Expected UI output:**
- Both items appear on **All Notifications**, newest first.
- Both show a green "Success" / red "Error" chip, their event/placement chips, a relative timestamp ("4 min ago"), and a NEW badge with an amber highlight (since both are well within 24 hours).
- On **Priority**, choosing Event → "Application Update" shows both; choosing Result → "Rejected" shows only the second one; "Top 5 latest" shows both (there are only two).

This exact shape was verified against a local mock server during development, and the app rendered correctly for both pages, all three filters, the Top 5 toggle, mobile widths down to 390px, and the loading/error/empty states.

## Git commands

```bash
git init
git add .
git commit -m "notification app"
git branch -M main
git remote add origin <repo-url>
git push -u origin main
```

(`.env` is git-ignored, so your token never gets committed — share `.env.example` instead.)
