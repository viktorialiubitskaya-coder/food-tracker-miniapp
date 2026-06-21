# Food Tracker · Telegram Mini App (Demo)

A portfolio demo of a Telegram Mini App for calorie & macro tracking. Runs fully
client-side in any browser — no backend, no Telegram required. All data lives in
an in-memory mock layer, so every action (add food, delete, log water, edit
goals) updates the UI live for the session.

**Live:** https://viktorialiubitskaya-coder.github.io/food-tracker-miniapp/

## Features

- 🍽️ **Today** — calorie progress, protein/fat/carbs rings, water log, meals grouped by type
- ➕ **Add** — searchable food database (24 items), portion picker, meal selector
- 📊 **Stats** — 7-day calorie bar chart + weekly averages (Recharts)
- ⚙️ **Profile** — adjustable nutrition goals (sliders)
- 🌐 **RU / EN** — full bilingual UI, including localized food names

## Stack

React 19 · TypeScript · Vite · Tailwind v4 · TanStack Query · Recharts ·
`@twa-dev/sdk` (Telegram WebApp)

## Develop

```bash
npm install
npm run dev      # http://localhost:5173/food-tracker-miniapp/
npm run build    # production build → dist/
npm run preview  # serve the production build
```

## Notes

This is the demo fork of a real Telegram bot's mini app. The production version
talks to a FastAPI backend over `/api`; here `src/api.ts` is swapped for an
in-memory mock (`src/mockData.ts`) so the app is self-contained and deployable
to static hosting.
