# Novi

Bite-size news that turns into icebreakers, so group leaders can open any meeting with something fun to talk about.

Built from Brady's Figma Make prototype. React + Vite + Tailwind CSS, installable on iPhone as a home-screen web app.

## Run it on your computer

```bash
npm install
npm run dev
```

Then open the link it prints (usually http://localhost:5173).

## Where things live

- `src/App.tsx`: all the screens (Today, Search, Saved, Profile, story page, topics sheet, widget preview)
- `src/data/stories.ts`: the story format, topic colors, and sample stories used if today's file can't load
- `public/stories.json`: today's stories (made each morning)
- `scripts/generate-stories.ts` and `scripts/sources.ts`: how the daily stories are made, and from which news feeds
- `.github/workflows/daily-stories.yml`: runs the story maker every morning
- `src/usePersistentState.ts`: remembers saved stories, topics and settings on the device
- `public/manifest.webmanifest` and the icons: what makes "Add to Home Screen" work

## Daily stories

Every morning a GitHub Action reads the news feeds in `scripts/sources.ts`, asks Claude to pick the best conversation starters for each topic, and writes the cards to `public/stories.json`. It needs an `ANTHROPIC_API_KEY` repository secret.

To make stories yourself: `ANTHROPIC_API_KEY=... npm run stories`
