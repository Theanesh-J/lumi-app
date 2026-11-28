# Lumi · 20-Minute Challenge (marketing prototype)

A mobile-first, standalone marketing experience for Lumi's Kickstarter campaign. Users scan a QR code, then reflect
on their scrolling habits, take a voluntary 20-minute phone-free challenge, meet Lumi and join the waitlist.
It does **not** block apps or read any phone data.

## Run
```bash
npm install
npm run dev          # http://localhost:5173 (also on your LAN, so you can open it on your phone)
npm run build        # static site in dist/, upload anywhere and point the QR code at it
npm run build:single # one self-contained HTML file in dist-single/
```

## Configure
Copy `.env.example` to `.env`:
- `VITE_WAITLIST_URL`: official Kickstarter / waitlist link (**required before launch**)
- `VITE_SHARE_URL`: link people share (defaults to the current page)

Add `?demo` (or `#demo`) to the URL for a 20-second challenge, which is useful for judges and testing.

## Structure
```
src/
  config.js                  campaign settings (URL, share text, durations)
  App.jsx                    screen routing, browser-history sync, shared state
  state/useChallengeTimer.js timestamp-based countdown (accurate when the phone locks)
  state/storage.js           sessionStorage helpers (survives refresh)
  state/share.js             native share + copy-link fallback
  state/format.js            time formatting
  data/activities.js         challenge activities + encouragement messages
  components/                Screen layout, Button, WaitlistButton, BarChart, ProgressRing, Logo
  screens/                   Welcome, Habits, ChooseChallenge, ActiveChallenge, MeetLumi, Complete
  styles/tokens.css          brand tokens (placeholder until Stage 3)
  styles/app.css             component styles
```
