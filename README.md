# Novi

**Bite-size news that turns into icebreakers, so group leaders can open any meeting with something fun to talk about.**

**[Try the live app →](https://novi-bice.vercel.app)** On an iPhone, open it in Safari, tap Share, then *Add to Home Screen* to use it like a native app.

<p>
  <img src="docs/screenshots/today.webp" width="200" alt="Today feed of icebreaker cards">
  <img src="docs/screenshots/story.webp" width="200" alt="Story page with the quick version">
  <img src="docs/screenshots/topics.webp" width="200" alt="Topic picker sheet">
  <img src="docs/screenshots/widget.webp" width="200" alt="Lock screen widget preview">
</p>

## The problem

Meetings often start with an awkward minute of silence. Group leaders like club presidents, team leads and TAs want a light way to warm up the room, but finding something fresh takes time. Generic icebreaker lists get stale fast, and scrolling the news for something shareable takes longer than the meeting intro itself.

## What Novi does

Each card takes a real story in sports, tech, food, culture and more, and turns it into a question the group can react to.

- **Today feed.** Every story leads with the question you would ask the room.
- **Story page.** A two-minute "quick version" so you can speak to it with confidence, ending with the exact line to say.
- **Topics.** Pick what your group cares about, and the feed follows.
- **Saved.** Bookmark starters for your next meeting. They stay on your phone between visits.
- **Search.** Find a story by topic or keyword.
- **Lock screen widget (preview).** A fresh starter shows up right before your next meeting.

## Design decisions

- **Lead with the question, not the headline.** Cards put the conversation starter in quotes over the image. The factual one-liner sits underneath, so a leader can read the card aloud as it is.
- **Skimmable in under a minute.** The quick version bolds the key facts, so someone glancing at their phone before a meeting still gets the gist.
- **"Bring it up" as the hand-off.** Each story ends with the line to say, so the leader goes from reading to talking without rephrasing anything.
- **Meet people where the meeting starts.** The lock screen widget is tied to the calendar ("Team sync in 12 min") and can be tapped to shuffle in a new starter.
- **Calm, editorial look.** A serif display face (DM Serif Display), soft pastel topic tags and full-bleed photos make it feel like a magazine rather than a news alert.

## Process

1. **Designed** the flows and screens in Figma.
2. **Prototyped** the full interactive flow in Figma Make, from picking topics to saving and opening a story.
3. **Built** the prototype into a real web app with Claude Code: saved stories and topics persist on the device, the app installs to the iPhone home screen, back gestures work, and it is deployed on Vercel.
4. **Next:** generate fresh stories every day from real news (the pipeline is built, see below), test with group leaders, and add a "group mode" where everyone in the meeting votes on which starter to use.

## Built with

- **React + TypeScript**, bundled with **Vite**
- **Tailwind CSS** for styling
- **Installable web app** (web app manifest, home-screen icons, iPhone safe areas)
- **Vercel** for hosting, redeploying on every push
- **Claude API** for the optional daily story pipeline

## Daily stories (optional)

`scripts/generate-stories.ts` reads free news feeds (listed in `scripts/sources.ts`), asks Claude to pick the stories that make the best light, inclusive icebreakers, and writes each card from the article text only. The result is saved to `public/stories.json`, which the app loads. Until that file exists, the app shows a built-in set of sample stories.

It runs from the **Actions** tab ("Daily stories", then *Run workflow*) and needs an `ANTHROPIC_API_KEY` repository secret. It uses Claude Haiku by default, which costs a few cents per run.

## Run it locally

```bash
npm install
npm run dev
```

Then open the link it prints (usually http://localhost:5173).

## Project structure

| Path | What's there |
| --- | --- |
| `src/App.tsx` | All the screens: Today, Search, Saved, Profile, story page, topic sheet, widget preview |
| `src/data/stories.ts` | The story format, topic colors and the sample stories |
| `src/useStories.ts` | Loads today's stories, falling back to the samples |
| `src/usePersistentState.ts` | Remembers saved stories, topics and settings on the device |
| `scripts/` | The daily story pipeline and its news sources |
| `public/` | Home-screen icons and the web app manifest |

---

Designed and built by Brady Meng, Northwestern University '30.
