import { useEffect, useState } from 'react'
import editorialImage from './assets/novi-editorial.webp'
import iphoneLockscreen from './assets/iphone-lockscreen.webp'
import topicImage from './assets/novi-topics.webp'
import { allCategories, type Story } from './data/stories'
import { usePersistentState } from './usePersistentState'
import { useStories } from './useStories'

type IconName = 'arrow' | 'bell' | 'bookmark' | 'check' | 'chevron' | 'clock' | 'help' | 'home' | 'logout' | 'search' | 'settings' | 'spark' | 'user'

function Icon({ name, size = 20, filled = false }: { name: IconName; size?: number; filled?: boolean }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <path d="M19 12H5m6-6-6 6 6 6" />,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z" /><path d="M10 21h4" /></>,
    bookmark: <path d="M6.5 4.8A1.8 1.8 0 0 1 8.3 3h7.4a1.8 1.8 0 0 1 1.8 1.8V21L12 17.7 6.5 21V4.8Z" />,
    check: <path d="m5 12 4 4L19 7" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    home: <><path d="m3.5 10 8.5-7 8.5 7" /><path d="M5.5 9v11h13V9M9.5 20v-6h5v6" /></>,
    help: <><circle cx="12" cy="12" r="9" /><path d="M9.8 9a2.4 2.4 0 1 1 3.2 2.3c-.8.3-1 1-1 1.7M12 17h.01" /></>,
    logout: <><path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9" /></>,
    search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" /></>,
    spark: <><path d="M12 2c.4 5.2 2.8 8 8 8-5.2.4-7.6 3.1-8 8-.4-4.9-2.8-7.6-8-8 5.2 0 7.6-2.8 8-8Z" /><path d="M19 17c.1 2 1 3 3 3-2 .1-2.9 1-3 3-.1-2-1-2.9-3-3 2-.1 2.9-1 3-3Z" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4.5 21c.7-4 3.2-6 7.5-6s6.8 2 7.5 6" /></>,
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}

// Each topic has its own illustration: a panel cut from one of two images.
const topicArt: Record<string, { image: string; panel: number; panels: number }> = {
  Sports: { image: editorialImage, panel: 0, panels: 3 },
  Technology: { image: editorialImage, panel: 1, panels: 3 },
  Food: { image: editorialImage, panel: 2, panels: 3 },
  Business: { image: topicImage, panel: 0, panels: 5 },
  Culture: { image: topicImage, panel: 1, panels: 5 },
  Science: { image: topicImage, panel: 2, panels: 5 },
  Travel: { image: topicImage, panel: 3, panels: 5 },
  World: { image: topicImage, panel: 4, panels: 5 },
}

function StoryImage({ category, tall = false }: { category: string; tall?: boolean }) {
  const art = topicArt[category] ?? topicArt.World
  return (
    <div className={`story-image ${tall ? 'h-[270px]' : 'h-[178px]'}`}>
      <img
        src={art.image}
        alt=""
        className="absolute top-0 h-full max-w-none object-cover"
        style={{ width: `${art.panels * 100}%`, left: `${art.panel * -100}%` }}
      />
    </div>
  )
}

function Home({
  stories,
  onStory,
  onCustomize,
  topics,
}: {
  stories: Story[]
  onStory: (story: Story) => void
  onCustomize: () => void
  topics: string[]
}) {
  const feed = stories.filter((story) => topics.includes(story.category))
  return (
    <main className="safe-top pb-28">
      <header className="px-8 pb-6 pt-6">
        <div className="flex items-center justify-between">
          <span className="text-2xl font-extrabold tracking-[-.05em]">Novi</span>
          <button onClick={onCustomize} className="rounded-full bg-[#dceeff] px-4 py-2.5 text-xs font-extrabold">Edit</button>
        </div>
      </header>

      <section>
        <div className="flex flex-col gap-4 px-5">
          {feed.map((story) => (
            <article
              key={story.id}
              className="story-card overflow-hidden rounded-[26px] border border-[#d9eafb] bg-white"
            >
              <button className="block w-full text-left" onClick={() => onStory(story)}>
                <div className="relative">
                  <StoryImage category={story.category} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[.11em] backdrop-blur">
                    {story.category}
                  </span>
                  <h3 className="absolute bottom-4 left-4 right-5 font-sans text-[23px] font-extrabold leading-[1.12] tracking-[-.035em] text-white">
                    “{story.quote}”
                  </h3>
                </div>
                <div className="p-5">
                  <p className="flex-1 text-[15px] font-semibold leading-[1.5] text-[#3f433e]">{story.icebreaker}</p>
                </div>
              </button>
            </article>
          ))}
          {feed.length === 0 && (
            <div className="flex min-h-64 flex-col items-center justify-center rounded-[24px] border border-dashed border-[#bcd8ef] bg-[#f8fbff] px-8 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#dceeff]"><Icon name="spark" /></span>
              <p className="mt-4 text-sm font-extrabold">Pick a few topics to fill your feed</p>
              <button onClick={onCustomize} className="mt-4 rounded-full bg-[#c9e5ff] px-5 py-3 text-xs font-extrabold">Choose topics</button>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

function Detail({ story, related, onStory, onBack, isSaved, toggleSaved }: {
  story: Story
  related: Story[]
  onStory: (story: Story) => void
  onBack: () => void
  isSaved: boolean
  toggleSaved: (story: Story) => void
}) {
  return (
    <main className="pb-12">
      <div className="safe-top absolute left-0 right-0 top-0 z-10">
        <div className="flex items-center justify-between p-5">
          <button onClick={onBack} className="glass-button" aria-label="Back"><Icon name="arrow" /></button>
          <button onClick={() => toggleSaved(story)} className={`glass-button ${isSaved ? '!bg-[#20231f] !text-white' : ''}`} aria-label={isSaved ? 'Remove from saved' : 'Save'}>
            <Icon name="bookmark" filled={isSaved} />
          </button>
        </div>
      </div>
      <StoryImage category={story.category} tall />
      <article className="safe-bottom relative -mt-7 rounded-t-[30px] bg-white px-5 pt-7">
        <div className="flex items-center gap-3">
          <span className="rounded-full px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[.1em]" style={{ background: story.accent }}>{story.category}</span>
          <span className="flex items-center gap-1.5 text-xs font-semibold text-[#77756e]"><Icon name="clock" size={14} /> {story.time} read</span>
        </div>
        <h1 className="mt-5 text-[38px] leading-[1.02] tracking-[-.042em]">“{story.quote}”</h1>
        <p className="mt-4 text-[18px] leading-[1.5] text-[#575953]">{story.summary}</p>

        <div className="my-7 h-px bg-black/10" />
        <p className="eyebrow">The quick version</p>
        <p className="mt-4 text-[16px] leading-7 text-[#555750]">
          {story.quick.map((sentence) => (
            sentence.bold
              ? <strong key={sentence.text} className="font-extrabold text-[#20231f]">{sentence.text} </strong>
              : <span key={sentence.text}>{sentence.text} </span>
          ))}
        </p>
        {story.source && (
          <a href={story.source.url} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#4f8dbb]">
            Read the full story on {story.source.name} <Icon name="chevron" size={14} />
          </a>
        )}

        <div className="mt-8 rounded-[24px] bg-[#dceeff] p-5">
          <p className="eyebrow">Bring it up</p>
          <p className="mt-3 text-[22px] leading-[1.2]">“{story.quote}”</p>
        </div>

        {related.length > 0 && (
          <>
            <h2 className="mt-9 text-2xl tracking-[-.025em]">Keep exploring</h2>
            <div className="mt-3 divide-y divide-black/10 border-y border-black/10">
              {related.map((item, index) => (
                <button key={item.id} onClick={() => onStory(item)} className="flex w-full items-center gap-4 py-4 text-left">
                  <span className="text-xs font-bold text-[#8a887f]">0{index + 1}</span>
                  <span className="flex-1 text-[15px] font-bold leading-5">“{item.quote}”</span>
                  <Icon name="chevron" size={17} />
                </button>
              ))}
            </div>
          </>
        )}
      </article>
    </main>
  )
}

function TopicSheet({ selected, setSelected, close }: { selected: string[]; setSelected: (items: string[]) => void; close: () => void }) {
  const toggle = (topic: string) => setSelected(selected.includes(topic) ? selected.filter((item) => item !== topic) : [...selected, topic])
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/35 backdrop-blur-[2px]" onClick={close}>
      <div className="sheet safe-bottom w-full max-w-[450px] rounded-t-[32px] bg-white" onClick={(event) => event.stopPropagation()}>
        <div className="p-5 pb-7">
          <div className="mx-auto mb-6 h-1 w-10 rounded-full bg-black/20" />
          <p className="eyebrow">Personalize Novi</p>
          <h2 className="mt-2 text-[31px] leading-tight tracking-[-.035em]">What do you want<br />to know about?</h2>
          <p className="mt-3 text-sm leading-5 text-[#686761]">Tap a topic to add or remove it from your home page.</p>
          <div className="mt-6 grid grid-cols-2 gap-2.5">
            {allCategories.map((topic) => {
              const active = selected.includes(topic)
              return (
                <button
                  key={topic}
                  onClick={() => toggle(topic)}
                  aria-pressed={active}
                  className={`flex h-14 items-center justify-between rounded-2xl border px-4 text-sm font-bold transition ${active ? 'border-[#20231f] bg-[#20231f] text-white' : 'border-black/10 bg-white'}`}
                >
                  {topic}
                  <span className={`flex h-6 w-6 items-center justify-center rounded-full ${active ? 'bg-white/15' : 'bg-[#eeece6]'}`}>
                    {active ? <Icon name="check" size={15} /> : <span className="text-lg font-normal">+</span>}
                  </span>
                </button>
              )
            })}
          </div>
          <button onClick={close} className="mt-6 h-14 w-full rounded-full bg-[#c9e5ff] text-sm font-extrabold text-[#20231f]">Save my topics ({selected.length})</button>
        </div>
      </div>
    </div>
  )
}

function SearchPage({ stories, onStory }: { stories: Story[]; onStory: (story: Story) => void }) {
  const [query, setQuery] = useState('')
  const normalizedQuery = query.trim().toLowerCase()
  const results = stories.filter((story) =>
    !normalizedQuery || [story.title, story.quote, story.category, story.summary, story.icebreaker].some((value) => value.toLowerCase().includes(normalizedQuery)),
  )

  return (
    <main className="safe-top min-h-screen px-5 pb-28">
      <h1 className="pt-6 font-sans text-[32px] font-extrabold tracking-[-.045em]">Search</h1>
      <div className="mt-5 flex h-14 items-center gap-3 rounded-2xl border border-[#d9eafb] bg-[#f5faff] px-4">
        <Icon name="search" size={21} />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="News, topics, or categories"
          className="h-full min-w-0 flex-1 bg-transparent text-[16px] font-semibold outline-none placeholder:text-[#8b9298]"
        />
      </div>

      {!query && (
        <div className="mt-6 flex flex-wrap gap-2">
          {allCategories.map((category) => (
            <button key={category} onClick={() => setQuery(category)} className="rounded-full bg-[#dceeff] px-4 py-2.5 text-xs font-extrabold">
              {category}
            </button>
          ))}
        </div>
      )}

      <div className="mt-7">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-sans text-sm font-extrabold">{query ? 'Results' : 'All news'}</h2>
          <span className="text-xs font-bold text-[#8b8981]">{results.length}</span>
        </div>
        <div className="space-y-2.5">
          {results.map((story) => (
            <button
              key={story.id}
              onClick={() => onStory(story)}
              className="flex w-full items-center gap-4 rounded-2xl border border-[#d9eafb] bg-white p-4 text-left"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#dceeff] text-xs font-extrabold">
                {story.category.slice(0, 1)}
              </span>
              <span className="flex-1 text-[14px] font-bold leading-5">“{story.quote}”</span>
              <Icon name="chevron" size={17} />
            </button>
          ))}
          {results.length === 0 && (
            <div className="rounded-2xl bg-[#f5faff] px-5 py-10 text-center">
              <p className="text-sm font-bold">No stories found</p>
              <p className="mt-1 text-xs text-[#77756e]">Try another topic or keyword.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}

function SavedPage({ savedStories, onStory }: { savedStories: Story[]; onStory: (story: Story) => void }) {
  return (
    <main className="safe-top min-h-screen px-5 pb-28">
      <div className="flex items-end justify-between pt-6">
        <h1 className="font-sans text-[32px] font-extrabold tracking-[-.045em]">Saved</h1>
        <span className="mb-1 text-xs font-bold text-[#8b8981]">{savedStories.length} {savedStories.length === 1 ? 'story' : 'stories'}</span>
      </div>
      {savedStories.length > 0 ? (
        <div className="mt-6 space-y-2.5">
          {savedStories.map((story) => (
            <button
              key={story.id}
              onClick={() => onStory(story)}
              className="flex min-h-16 w-full items-center gap-4 rounded-2xl border border-[#d9eafb] bg-[#f8fbff] px-4 py-3.5 text-left"
            >
              <span className="flex-1 text-[14px] font-bold leading-5">“{story.quote}”</span>
              <Icon name="chevron" size={17} />
            </button>
          ))}
        </div>
      ) : (
        <div className="mt-6 flex min-h-64 flex-col items-center justify-center rounded-[24px] border border-dashed border-[#bcd8ef] bg-[#f8fbff] px-8 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#dceeff]"><Icon name="bookmark" /></span>
          <p className="mt-4 text-sm font-extrabold">No saved stories yet</p>
          <p className="mt-1 text-xs leading-5 text-[#77756e]">Open any story and tap the bookmark to keep it here.</p>
        </div>
      )}
    </main>
  )
}

function Switch({ enabled, onClick, label }: { enabled: boolean; onClick: () => void; label: string }) {
  return (
    <button onClick={onClick} className={`relative h-7 w-12 rounded-full transition ${enabled ? 'bg-[#79b9eb]' : 'bg-[#d8dadd]'}`} role="switch" aria-checked={enabled} aria-label={label}>
      <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-sm transition-all ${enabled ? 'left-6' : 'left-1'}`} />
    </button>
  )
}

function ProfilePage({ topics, onEditTopics, onWidget }: { topics: string[]; onEditTopics: () => void; onWidget: () => void }) {
  const [notifications, setNotifications] = usePersistentState('newsAlerts', true)
  const [weeklyDigest, setWeeklyDigest] = usePersistentState('weeklyDigest', false)
  return (
    <main className="safe-top min-h-screen px-5 pb-28">
      <h1 className="pt-6 font-sans text-[32px] font-extrabold tracking-[-.045em]">Profile</h1>
      <section className="mt-6 flex items-center gap-4 rounded-[24px] bg-[#dceeff] p-5">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-lg font-extrabold">AL</span>
        <div className="min-w-0 flex-1">
          <p className="text-lg font-extrabold">Alex Lee</p>
          <p className="mt-0.5 truncate text-xs font-semibold text-[#66737e]">alex.lee@example.com</p>
        </div>
        <button className="rounded-full bg-white px-3 py-2 text-xs font-extrabold">Edit</button>
      </section>

      <section className="mt-6">
        <p className="mb-2 px-1 text-[11px] font-extrabold uppercase tracking-[.12em] text-[#77756e]">Your Novi</p>
        <div className="overflow-hidden rounded-2xl border border-[#d9eafb]">
          <button onClick={onEditTopics} className="flex w-full items-center gap-3 bg-white px-4 py-4 text-left">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#dceeff]"><Icon name="spark" size={18} /></span>
            <span className="flex-1 text-sm font-bold">Topics</span>
            <span className="text-xs font-bold text-[#8b8981]">{topics.length} selected</span>
            <Icon name="chevron" size={17} />
          </button>
          <div className="mx-4 h-px bg-[#e5edf4]" />
          <button onClick={onWidget} className="flex w-full items-center gap-3 bg-white px-4 py-4 text-left">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#dceeff]"><Icon name="clock" size={18} /></span>
            <span className="flex-1 text-sm font-bold">Lock Screen widget</span>
            <span className="text-xs font-bold text-[#4f8dbb]">Preview</span>
            <Icon name="chevron" size={17} />
          </button>
          <div className="mx-4 h-px bg-[#e5edf4]" />
          <div className="flex items-center gap-3 bg-white px-4 py-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#dceeff]"><Icon name="bell" size={18} /></span>
            <span className="flex-1 text-sm font-bold">News alerts</span>
            <Switch label="News alerts" enabled={notifications} onClick={() => setNotifications(!notifications)} />
          </div>
          <div className="mx-4 h-px bg-[#e5edf4]" />
          <div className="flex items-center gap-3 bg-white px-4 py-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#dceeff]"><Icon name="clock" size={18} /></span>
            <span className="flex-1 text-sm font-bold">Weekly digest</span>
            <Switch label="Weekly digest" enabled={weeklyDigest} onClick={() => setWeeklyDigest(!weeklyDigest)} />
          </div>
        </div>
      </section>

      <section className="mt-6">
        <p className="mb-2 px-1 text-[11px] font-extrabold uppercase tracking-[.12em] text-[#77756e]">Account</p>
        <div className="overflow-hidden rounded-2xl border border-[#d9eafb]">
          {[
            { icon: 'settings' as const, label: 'Account settings' },
            { icon: 'help' as const, label: 'Help & support' },
            { icon: 'user' as const, label: 'Privacy & data' },
          ].map((item, index) => (
            <div key={item.label}>
              {index > 0 && <div className="mx-4 h-px bg-[#e5edf4]" />}
              <button className="flex w-full items-center gap-3 bg-white px-4 py-4 text-left">
                <Icon name={item.icon} size={19} />
                <span className="flex-1 text-sm font-bold">{item.label}</span>
                <Icon name="chevron" size={17} />
              </button>
            </div>
          ))}
        </div>
      </section>
      <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl border border-[#d9eafb] py-4 text-sm font-extrabold">
        <Icon name="logout" size={18} /> Sign out
      </button>
      <p className="mt-5 text-center text-[10px] font-bold text-[#a19f98]">Novi 1.0</p>
    </main>
  )
}

function LockScreenPreview({ stories, onBack }: { stories: Story[]; onBack: () => void }) {
  const [storyIndex, setStoryIndex] = useState(0)
  const story = stories[storyIndex % stories.length]
  const showAnother = () => {
    setStoryIndex((current) => {
      if (stories.length === 1) return current
      let next = current
      while (next === current) next = Math.floor(Math.random() * stories.length)
      return next
    })
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white sm:min-h-[900px]">
      <img src={iphoneLockscreen} alt="iPhone lock screen" className="absolute inset-0 h-full w-full object-cover" />

      <div className="safe-top relative z-20">
        <div className="flex items-center justify-between p-5">
          <button onClick={onBack} className="glass-button !border-black/10 !bg-white/90 !text-[#20231f]" aria-label="Back to profile">
            <Icon name="arrow" />
          </button>
          <button onClick={showAnother} className="glass-button !border-black/10 !bg-white/90 !text-[#20231f]" aria-label="Show another headline">
            <Icon name="spark" />
          </button>
        </div>
      </div>

      <div className="absolute left-[4%] right-[4%] top-[51%] z-10">
        <div className="mb-2 flex items-center justify-between px-1 drop-shadow">
          <span className="text-[10px] font-bold text-white/90">Team sync in 12 min</span>
          <span className="text-[10px] font-extrabold uppercase tracking-[.12em] text-white/70">Novi</span>
        </div>
        <button
          onClick={showAnother}
          className="relative block h-[250px] w-full overflow-hidden rounded-[24px] border border-white/25 text-left shadow-[0_18px_50px_rgba(7,20,31,.35)]"
          aria-label="Show another conversation starter"
        >
          <StoryImage category={story.category} tall />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/10" />
          <div className="absolute inset-x-0 bottom-0 p-4">
            <span className="text-[9px] font-extrabold uppercase tracking-[.13em] text-white/75">{story.category}</span>
            <h1 className="mt-1.5 font-sans text-[18px] font-extrabold leading-[1.12] tracking-[-.03em] text-white">“{story.quote}”</h1>
            <p className="mt-2 text-[10px] font-semibold leading-[1.4] text-white/80">{story.icebreaker}</p>
          </div>
        </button>
      </div>
    </main>
  )
}

type Tab = 'home' | 'search' | 'saved' | 'profile'

function BottomNav({ active, onChange, savedCount }: { active: Tab; onChange: (tab: Tab) => void; savedCount: number }) {
  const items: { id: Tab; label: string; icon: IconName }[] = [
    { id: 'home', label: 'Today', icon: 'home' },
    { id: 'search', label: 'Search', icon: 'search' },
    { id: 'saved', label: savedCount ? `Saved ${savedCount}` : 'Saved', icon: 'bookmark' },
    { id: 'profile', label: 'Profile', icon: 'user' },
  ]
  return (
    <nav className="safe-bottom fixed bottom-0 left-1/2 z-30 w-full max-w-[450px] -translate-x-1/2 border-t border-[#d9eafb] bg-white/95 backdrop-blur-xl sm:bottom-8 sm:rounded-b-[40px]">
      <div className="flex h-[78px] items-center justify-around px-7">
        {items.map((item) => (
          <button key={item.id} onClick={() => onChange(item.id)} className={`nav-item ${active === item.id ? 'text-[#20231f]' : ''}`} aria-current={active === item.id ? 'page' : undefined}>
            <Icon name={item.icon} filled={(item.id === 'home' && active === 'home') || (item.id === 'saved' && savedCount > 0)} />
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}

/** Which full-screen page is open on top of the tabs. Kept in browser history so swipe-back / the back button works. */
type Overlay = { story: Story } | { widget: true } | null

export default function App() {
  const stories = useStories()
  const [overlay, setOverlay] = useState<Overlay>(null)
  const [activeTab, setActiveTab] = usePersistentState<Tab>('tab', 'home')
  const [topicsOpen, setTopicsOpen] = useState(false)
  const [topics, setTopics] = usePersistentState('topics', ['Sports', 'Technology', 'Food'])
  // Saved stories are kept whole, so they stay readable after they leave the daily feed.
  const [saved, setSaved] = usePersistentState<Story[]>('savedStories', [])
  const isSaved = (story: Story) => saved.some((item) => item.id === story.id)
  const toggleSaved = (story: Story) =>
    setSaved((items) => (items.some((item) => item.id === story.id) ? items.filter((item) => item.id !== story.id) : [story, ...items]))

  useEffect(() => {
    const onPop = (event: PopStateEvent) => setOverlay((event.state as Overlay) ?? null)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const open = (next: Exclude<Overlay, null>) => {
    window.history.pushState(next, '')
    setOverlay(next)
  }
  const openStory = (story: Story) => open({ story })
  const close = () => window.history.back()

  // Start each new page at the top, like a native app.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [overlay, activeTab])

  const related = (story: Story) => stories.filter((item) => item.category === story.category && item.id !== story.id).slice(0, 3)

  return (
    <div className="min-h-screen bg-[#eaf4ff] sm:py-8">
      <div className="relative mx-auto min-h-screen max-w-[450px] overflow-hidden bg-white shadow-[0_20px_70px_rgba(26,30,24,.12)] sm:min-h-[900px] sm:rounded-[40px]">
        {overlay && 'widget' in overlay ? (
          <LockScreenPreview stories={stories} onBack={close} />
        ) : overlay && 'story' in overlay ? (
          <Detail
            key={overlay.story.id}
            story={overlay.story}
            related={related(overlay.story)}
            onStory={openStory}
            onBack={close}
            isSaved={isSaved(overlay.story)}
            toggleSaved={toggleSaved}
          />
        ) : (
          <>
            {activeTab === 'home' && <Home stories={stories} onStory={openStory} onCustomize={() => setTopicsOpen(true)} topics={topics} />}
            {activeTab === 'search' && <SearchPage stories={stories} onStory={openStory} />}
            {activeTab === 'saved' && <SavedPage savedStories={saved} onStory={openStory} />}
            {activeTab === 'profile' && <ProfilePage topics={topics} onEditTopics={() => setTopicsOpen(true)} onWidget={() => open({ widget: true })} />}
            <BottomNav active={activeTab} onChange={setActiveTab} savedCount={saved.length} />
          </>
        )}
        {topicsOpen && <TopicSheet selected={topics} setSelected={setTopics} close={() => setTopicsOpen(false)} />}
      </div>
    </div>
  )
}
