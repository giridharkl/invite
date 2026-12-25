# 💍 Shreyas Giridhar & SriLakshmi — Wedding Invitation

A digital wedding invitation built with React, TypeScript, and Vite.

## ✨ Features

- Animated gate reveal & curtain lightbox on first visit
- Live countdown timer to the Muhurtham (25th February 2027)
- Event timeline — Devara Samaradhane, Varapooje, Muhurtham, Reception, Satyanarayana Pooja
- Falling petals and ambient audio
- Fully responsive for mobile guests

## 📅 Events

| Event | Date & Time | Venue & Address |
| ----- | ----------- | --------------- |
| 🪔 Devara Samaradhane | 22 Feb 2027 · 10:30 AM | 1134, 4th Cross, 1A Main Road, 2nd Railway Parallel Road, KS Town, Bengaluru |
| 🪔 Varapooje | 24 Feb 2027 · 6:30 PM onwards | Neela Convention Hall, Hoskur, Bengaluru |
| 🕉️ Muhurtham | 25 Feb 2027 · Muhurtham 11:45 AM–12:30 PM | Neela Convention Hall, Hoskur, Bengaluru |
| ✨ Reception | 25 Feb 2027 · 6 PM | Neela Convention Hall, Hoskur, Bengaluru |
| ✨ Sathyanarayana Pooja | 26 Feb 2027 · 10:30 AM onwards | Neela Convention Hall, Hoskur, Bengaluru |

## 🧱 Tech Stack

- React 19 + TypeScript
- Vite for dev server and production builds
- Plain CSS (no UI framework)
- ESLint for linting

## 📁 Project Structure

```
src/
  App.tsx              — top-level app state (gate, reveal, lightbox, modal)
  data/                — config, event list, and guest tier definitions
  components/
    hero/              — landing hero section
    events/            — event timeline, cards, and info modal
    lightbox/           — scratch/tap/curtain card reveal animations
    gate/              — entry gate overlay
  hooks/               — shared React hooks (e.g. scroll reveal)
  utils/               — audio, canvas painting, and petal animation helpers
  assets/cards/        — invitation card images
```

## 🎟️ Guest Tiers

Each guest group is assigned a URL hash token that determines which events they see. Guest tiers and their tokens are defined in `src/data/events.ts`.

## 🛠 Local Development

```bash
npm install
npm run dev
```

## 🚀 Deployment

Pushes to `main` automatically deploy to GitHub Pages via the workflow in `.github/workflows/deploy.yml`.

## ✏️ Customisation

All names, dates, and venue details are in one place:

- `src/data/config.ts` — couple names, parents, wedding date, venue, hero text
- `src/data/events.ts` — event list, card messages, scratch card themes, guest tiers
