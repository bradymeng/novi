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
- `src/data/stories.ts`: the stories shown in the app
- `src/usePersistentState.ts`: remembers saved stories, topics and settings on the device
- `public/manifest.webmanifest` and the icons: what makes "Add to Home Screen" work
