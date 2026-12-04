# Lumi · Take 20 Minutes Back

A mobile-first marketing experience for **Lumi**, a palm-sized focus device, built for a marketing hackathon ahead of
Lumi's Kickstarter launch. People scan a QR code, reflect on their scrolling habits, take a voluntary phone-free
challenge, meet Lumi, see how they rank, and join the Kickstarter waitlist.

> This is a standalone marketing web app. It does **not** block apps, read screen-time data or control the Lumi device.

## Screenshots

| Welcome | Scrolling habits | Choose a challenge |
|---|---|---|
| ![Welcome screen](docs/screenshots/01-welcome.png) | ![Your Scrolling Habits](docs/screenshots/02-habits.png) | ![Choose a challenge length and activity](docs/screenshots/03-choose.png) |

| Active challenge | Meet Lumi | Challenge finished |
|---|---|---|
| ![Active challenge countdown](docs/screenshots/04-active.png) | ![Meet Lumi](docs/screenshots/05-meet-lumi.png) | ![Challenge finished, ended early](docs/screenshots/06-complete.png) |

| Leaderboards |
|---|
| ![Leaderboards with Join the leaderboard form](docs/screenshots/07-leaderboards.png) |

## The journey

1. **Welcome:** "Your phone takes enough of your time. Take 20 minutes back."
2. **Your scrolling habits:** a slider for estimated daily social-media time, a weekly bar chart, and weekly and yearly
   totals. Everything is clearly labelled as an estimate.
3. **Choose a challenge:** pick a length (5–60 min, default 20) and a real-world activity, or tap "Surprise me".
4. **Active challenge:** a countdown ring with pause/resume and end early. It stays accurate when the phone locks.
5. **Meet Lumi:** what the device is and how it works (Pick. Tap. Phone down.).
6. **Complete:** "Well done!", share or copy link, and a Kickstarter waitlist button.
7. **Leaderboards:** University and Friends boards. Choose a name and university to join; your minutes count towards both.

## Features

- Smooth single-page flow; the phone's back gesture works between screens
- Timestamp-based timer that survives refreshes and screen locks
- Adjustable challenge length
- University and Friends leaderboards with an optional name and university
- Native share sheet where supported, with a copy-link fallback
- Configurable Kickstarter/waitlist URL (shows a "coming soon" note until set)
- Lumi brand styling: Fredoka + Nunito, chunky outlines, comic-panel illustrations
- Accessible controls: large tap targets, keyboard support, reduced-motion support
- No backend, accounts, tracking or paid services

## Run it

Requires [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev          # http://localhost:5173 (the "Network" URL works on your phone on the same Wi-Fi)
npm run build        # static site in dist/ — host anywhere and point the QR code at it
npm run build:single # one self-contained HTML file in dist-single/
```

### Demo mode

Add `#demo` (or `?demo`) to the URL and every minute of the challenge runs as one second, so a full 20-minute challenge
finishes in 20 seconds. Useful for judges and testing.

### Hosting for the QR code

1. `npm run build`
2. Drag the `dist` folder onto [Netlify Drop](https://app.netlify.com/drop) (or use GitHub Pages / Vercel).
3. Generate a QR code from the URL you get. Re-deploy to the same site to keep the QR code working.

## Configure

Copy `.env.example` to `.env`:

| Variable | Purpose |
|---|---|
| `VITE_WAITLIST_URL` | Official Kickstarter / waitlist link. **Placeholder until set.** |
| `VITE_SHARE_URL` | Link people share (defaults to the current page) |

Challenge lengths are set in `DURATION_OPTIONS` in `src/config.js`.

## Data and privacy

- Leaderboard names and scores in `src/data/leaderboards.js` are **sample data** and are labelled as such in the app.
  Replace them with real results when a backend exists.
- The optional name and university are kept in `sessionStorage` for the current visit only and never sent anywhere.
- The app makes no network requests and asks for no permissions.

## Project structure

```
src/
  App.jsx                     screen routing, browser-history sync, shared state
  config.js                   campaign settings: waitlist URL, share text, durations, demo mode
  main.jsx                    entry point and font imports
  components/
    Screen.jsx                shared layout (header, body, sticky footer)
    Button.jsx, WaitlistButton.jsx
    BarChart.jsx, ProgressRing.jsx
    Mascot.jsx, Logo.jsx, Decor.jsx   Lumi illustration, logo, sparkles, badges, stickers
    ProfileCard.jsx           optional name and university for the leaderboards
  screens/
    Welcome.jsx, Habits.jsx, ChooseChallenge.jsx, ActiveChallenge.jsx,
    MeetLumi.jsx, Complete.jsx, Leaderboards.jsx
  state/
    useChallengeTimer.js      timestamp-based countdown
    storage.js                sessionStorage helpers
    share.js                  native share + copy-link fallback
    format.js                 time and number formatting
  data/
    activities.js             challenge activities and encouragement messages
    leaderboards.js           sample leaderboard data and ranking
  styles/
    tokens.css                Lumi brand tokens (colours, fonts, radii, shadows)
    app.css                   component styles
docs/screenshots/             app screenshots used in this README
```

## Tech

React 19 · Vite · plain CSS · Lucide icons · Fontsource (Fredoka, Nunito)
