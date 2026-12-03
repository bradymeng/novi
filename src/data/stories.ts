// The app loads fresh stories from public/stories.json (made each morning by
// scripts/generate-stories.ts). The hand-written stories below, copied from the
// Figma Make prototype, are only shown if that file can't be loaded.

export type Story = {
  id: string
  category: string
  accent: string
  title: string
  /** The conversation starter, shown in quotes on the card */
  quote: string
  summary: string
  /** The one-line fact under the card image */
  icebreaker: string
  time: string
  brief: string
  /** "The quick version": bold sentences are the key facts */
  quick: { text: string; bold?: boolean }[]
  /** Where the story came from, linked from the story page */
  source?: { name: string; url: string }
  /** The day the story was made, YYYY-MM-DD */
  date?: string
}

/** Soft pastel tag color for each topic */
export const categoryAccents: Record<string, string> = {
  Sports: '#dce7ff',
  Technology: '#dfead3',
  Food: '#ffd9c9',
  Business: '#dceeff',
  Culture: '#f3ddff',
  Science: '#d9f2ec',
  Travel: '#dceeff',
  World: '#e6e8ee',
}

export const allCategories = ['Sports', 'Technology', 'Food', 'Business', 'Culture', 'Science', 'Travel', 'World']

export const fallbackStories: Story[] = [
  {
    id: 'sample-0',
    category: 'Sports',
    accent: '#dce7ff',
    title: 'A rivalry rematch delivered until the final second',
    quote: 'Did anyone catch that New York comeback against Chicago?',
    summary: 'New York edged Chicago 108–106 after a last-minute comeback, setting up a tense playoff race.',
    icebreaker: 'New York beat Chicago 108–106 with a last-second comeback.',
    time: '2 min',
    brief: 'The game everyone was talking about',
    quick: [
      { text: 'New York erased a 12-point deficit in the fourth quarter.', bold: true },
      { text: 'A 14–2 run brought the game level before the final minute.' },
      { text: 'The winning basket came with only seconds left, sealing a 108–106 result.', bold: true },
      { text: 'The comeback now puts both teams within reach of the final playoff spot.' },
    ],
  },
  {
    id: 'sample-1',
    category: 'Technology',
    accent: '#dfead3',
    title: 'A tiny AI device wants to replace your screen time',
    quote: 'Would you wear an AI device if it meant less screen time?',
    summary: 'A new wearable assistant handles messages and everyday questions without asking you to open another app.',
    icebreaker: 'A new AI pin handles messages without needing a screen.',
    time: '3 min',
    brief: 'A calmer take on personal technology',
    quick: [
      { text: 'A new wearable AI pin can answer questions, send messages and manage reminders without a traditional screen.', bold: true },
      { text: 'Its creators say the device is meant to reduce the time people spend opening and switching between apps.' },
      { text: 'Questions about privacy, battery life and accuracy are still unresolved.', bold: true },
      { text: 'The first devices are expected to reach customers this summer.' },
    ],
  },
  {
    id: 'sample-2',
    category: 'Food',
    accent: '#ffd9c9',
    title: 'Why spring pasta is suddenly everywhere',
    quote: 'Has anyone tried the spring pasta trend with peas and lemon?',
    summary: 'Chefs are turning peas, herbs and lemon into the season’s easiest weeknight dinner.',
    icebreaker: 'Spring pasta with peas, herbs and lemon is the season’s breakout dish.',
    time: '2 min',
    brief: 'The dish defining the season',
    quick: [
      { text: 'Chefs are building simple spring pasta dishes around peas, fresh herbs and lemon.', bold: true },
      { text: 'The combination is appearing on restaurant menus because it is seasonal, affordable and quick to prepare.' },
      { text: 'Home cooks have helped the dish spread through short recipe videos.', bold: true },
      { text: 'Most versions can be made in under 30 minutes with ingredients from an ordinary grocery store.' },
    ],
  },
  {
    id: 'sample-3',
    category: 'Business',
    accent: '#dceeff',
    title: 'The four-day workweek is gaining serious momentum',
    quote: 'Would you work four longer days for a three-day weekend?',
    summary: 'A new group of major employers is testing shorter workweeks after trials showed steady output and happier teams.',
    icebreaker: 'More companies are testing four-day weeks without cutting pay.',
    time: '3 min',
    brief: 'A new shape for the workweek',
    quick: [
      { text: 'A new group of employers is beginning six-month trials of a 32-hour workweek with no reduction in pay.', bold: true },
      { text: 'Employees will work four days while teams measure output, retention and customer response.' },
      { text: 'Earlier trials found that productivity remained steady while burnout and sick days fell.', bold: true },
      { text: 'The results will determine whether these companies make the schedule permanent.' },
    ],
  },
  {
    id: 'sample-4',
    category: 'Culture',
    accent: '#f3ddff',
    title: 'The museum show turning visitors into the artists',
    quote: 'Does art get more interesting when the audience can change it?',
    summary: 'An interactive exhibition is drawing record crowds by letting visitors reshape the artwork in real time.',
    icebreaker: 'A record-breaking art show lets every visitor change the work.',
    time: '2 min',
    brief: 'The exhibition everyone is joining',
    quick: [
      { text: 'A new museum installation changes its color, sound and shape in response to each visitor.', bold: true },
      { text: 'That means no two people experience exactly the same artwork.' },
      { text: 'The show has already drawn the museum’s largest crowds of the year.', bold: true },
      { text: 'Other galleries are watching to see whether participatory exhibits can bring in new audiences.' },
    ],
  },
  {
    id: 'sample-5',
    category: 'Science',
    accent: '#d9f2ec',
    title: 'Scientists found a promising way to revive tired soil',
    quote: 'Did you know fungi might help revive tired farmland?',
    summary: 'A simple mix of fungi and native plants helped depleted farmland hold more water and produce stronger crops.',
    icebreaker: 'Fungi and native plants may help depleted farmland recover faster.',
    time: '3 min',
    brief: 'A small breakthrough underground',
    quick: [
      { text: 'Researchers combined beneficial fungi with native plants to repair soil depleted by intensive farming.', bold: true },
      { text: 'The treated plots held more water and supported stronger crops through dry conditions.' },
      { text: 'The approach works with natural soil systems rather than relying on additional fertilizer.', bold: true },
      { text: 'A larger field trial will test whether the results can be repeated across different climates.' },
    ],
  },
  {
    id: 'sample-6',
    category: 'Travel',
    accent: '#dceeff',
    title: 'Travelers are trading famous capitals for quieter coasts',
    quote: 'Would you skip a famous capital for a quieter coastal town?',
    summary: 'Smaller seaside towns are seeing a rise in longer stays as visitors look for slower, less crowded trips.',
    icebreaker: 'Travelers are choosing smaller coastal towns over crowded capitals.',
    time: '2 min',
    brief: 'The summer shift toward slower trips',
    quick: [
      { text: 'New booking data shows travelers choosing smaller coastal towns instead of crowded capital cities.', bold: true },
      { text: 'They are also staying longer and planning fewer activities each day.' },
      { text: 'Lower costs and a desire for quieter trips are driving the change.', bold: true },
      { text: 'Popular seaside communities are now looking for ways to welcome visitors without losing their local character.' },
    ],
  },
  {
    id: 'sample-7',
    category: 'World',
    accent: '#e6e8ee',
    title: 'Global leaders agreed on a new clean-energy target',
    quote: 'Did you see the new global clean-energy agreement?',
    summary: 'The international agreement aims to speed up renewable energy projects while lowering costs for developing nations.',
    icebreaker: 'World leaders agreed to accelerate affordable renewable energy.',
    time: '3 min',
    brief: 'A shared target for cleaner energy',
    quick: [
      { text: 'Global leaders agreed to speed up renewable-energy development through a shared international target.', bold: true },
      { text: 'The agreement also calls for more affordable financing for developing nations.' },
      { text: 'The target is significant, but each country must still turn it into domestic policy.', bold: true },
      { text: 'The next round of negotiations will focus on funding and measurable deadlines.' },
    ],
  },
]
