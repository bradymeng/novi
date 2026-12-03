/**
 * Makes today's Novi stories.
 *
 *   1. Reads the latest headlines from the news feeds in sources.ts.
 *   2. Asks Claude to pick the two best conversation starters for each topic.
 *   3. Reads those articles and asks Claude to write each card: the question,
 *      the one-line fact, the "quick version" and the "Bring it up" line.
 *   4. Saves everything to public/stories.json, which the app loads.
 *
 * Run it with:  ANTHROPIC_API_KEY=... npm run stories
 * A GitHub Action runs it every morning (.github/workflows/daily-stories.yml).
 */
import Anthropic from '@anthropic-ai/sdk'
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod'
import { XMLParser } from 'fast-xml-parser'
import { writeFile } from 'node:fs/promises'
import { z } from 'zod'
import { categoryAccents, type Story } from '../src/data/stories'
import { sources } from './sources'

// Haiku is the low-cost model (a few cents a day). Set NOVI_MODEL=claude-opus-5-5 for the best writing.
const MODEL = process.env.NOVI_MODEL || 'claude-haiku-5-5'
// Server-side refusal fallbacks exist for Opus/Sonnet, not Haiku.
const fallback: Pick<Anthropic.Beta.Messages.MessageCreateParamsNonStreaming, 'betas' | 'fallbacks'> = MODEL.startsWith('claude-haiku')
  ? {}
  : { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' }
const STORIES_PER_TOPIC = 2
const OUTPUT_FILE = new URL('../public/stories.json', import.meta.url)

const client = new Anthropic()

type Headline = { title: string; description: string; link: string; source: string }

// ---------- 1. Headlines ----------

function asText(value: unknown): string {
  if (typeof value === 'string') return value
  if (value && typeof value === 'object' && '#text' in value) return String((value as { '#text': unknown })['#text'])
  return ''
}

function stripTags(html: string) {
  return html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, '’').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim()
}

async function readFeed(url: string): Promise<Headline[]> {
  const response = await fetch(url, { headers: { 'User-Agent': 'NoviBot/1.0 (news icebreaker app)' } })
  if (!response.ok) throw new Error(`${url} returned ${response.status}`)
  const xml = new XMLParser({ ignoreAttributes: false }).parse(await response.text())
  const channel = xml?.rss?.channel
  const items = Array.isArray(channel?.item) ? channel.item : channel?.item ? [channel.item] : []
  const source = stripTags(asText(channel?.title)).replace(/^NYT > /, 'New York Times: ').replace(/^BBC (News|Sport) - /, 'BBC: ')
  return items.slice(0, 15).map((item: Record<string, unknown>) => ({
    title: stripTags(asText(item.title)),
    description: stripTags(asText(item.description)),
    link: asText(item.link),
    source,
  })).filter((h: Headline) => h.title && h.link)
}

// ---------- 2. Pick the best conversation starters ----------

const PickSchema = z.object({
  picks: z.array(z.number().int()).describe('Indexes of the chosen headlines, best first'),
})

const EDITOR_GUIDE = `You are the editor of Novi, an app that gives group leaders (club presidents, team leads, TAs) a quick, fun conversation starter to open a meeting.
A good Novi story is light, surprising or curious, and easy for anyone to have an opinion on without expertise.
Avoid stories about deaths, violence, crime, disasters, illness, or divisive party politics, and anything that could make someone in the room uncomfortable.`

async function pickHeadlines(topic: string, headlines: Headline[]): Promise<Headline[]> {
  const list = headlines.map((h, i) => `${i}. ${h.title}: ${h.description}`).join('\n')
  const response = await client.beta.messages.parse({
    model: MODEL,
    max_tokens: 2000,
    ...fallback,
    output_config: { effort: 'low', format: zodOutputFormat(PickSchema) },
    system: EDITOR_GUIDE,
    messages: [{
      role: 'user',
      content: `Here are today's ${topic} headlines. Pick up to ${STORIES_PER_TOPIC + 1} that would make the best meeting icebreakers, best first. If none are suitable, return an empty list.\n\n${list}`,
    }],
  })
  if (response.stop_reason === 'refusal' || !response.parsed_output) return []
  return response.parsed_output.picks.map((i) => headlines[i]).filter(Boolean)
}

// ---------- 3. Read the article and write the card ----------

async function readArticle(url: string): Promise<string> {
  try {
    const response = await fetch(url, { headers: { 'User-Agent': 'NoviBot/1.0 (news icebreaker app)' } })
    if (!response.ok) return ''
    const html = await response.text()
    const paragraphs = [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map((m) => stripTags(m[1])).filter((p) => p.length > 40)
    return paragraphs.join('\n').slice(0, 8000)
  } catch {
    return ''
  }
}

const CardSchema = z.object({
  suitable: z.boolean().describe('false if this story is not a good, light icebreaker after all'),
  title: z.string().describe('Plain headline, under 70 characters'),
  quote: z.string().describe('The conversation starter: one open, friendly question the leader can read aloud to the room, under 80 characters, no surrounding quote marks'),
  icebreaker: z.string().describe('One short factual sentence that explains the story, under 90 characters'),
  summary: z.string().describe('One or two sentences, under 160 characters, setting up the story'),
  quick: z.array(z.object({ text: z.string(), bold: z.boolean() })).describe('The quick version: 3 or 4 short sentences, the key facts first; mark the 2 most important as bold'),
  minutes: z.number().int().describe('Reading time of the quick version in minutes, 1 to 3'),
})

async function writeCard(topic: string, headline: Headline, index: number): Promise<Story | null> {
  const article = await readArticle(headline.link)
  const response = await client.beta.messages.parse({
    model: MODEL,
    max_tokens: 4000,
    ...fallback,
    output_config: { effort: 'low', format: zodOutputFormat(CardSchema) },
    system: `${EDITOR_GUIDE}

Write in a warm, plain, editorial voice. Every fact you write must come from the source text below. Never add numbers, names or details that are not in it. If the source is too thin for 3 sentences, write fewer.`,
    messages: [{
      role: 'user',
      content: `Topic: ${topic}
Headline: ${headline.title}
Summary: ${headline.description}
Source: ${headline.source}

Article text (may be empty or partial):
${article || '(not available)'}`,
    }],
  })
  const card = response.parsed_output
  if (response.stop_reason === 'refusal' || !card || !card.suitable || card.quick.length === 0) return null
  const today = new Date().toISOString().slice(0, 10)
  return {
    id: `${today}-${topic.toLowerCase()}-${index}`,
    category: topic,
    accent: categoryAccents[topic] ?? '#dceeff',
    title: card.title,
    quote: card.quote.replace(/^["“]|["”]$/g, ''),
    summary: card.summary,
    icebreaker: card.icebreaker,
    time: `${Math.min(3, Math.max(1, card.minutes))} min`,
    brief: card.title,
    quick: card.quick,
    source: { name: headline.source, url: headline.link },
    date: today,
  }
}

// ---------- 4. Put it together ----------

async function storiesFor(topic: string, feeds: string[]): Promise<Story[]> {
  const results = await Promise.allSettled(feeds.map(readFeed))
  const headlines = results.flatMap((r) => (r.status === 'fulfilled' ? r.value : []))
  results.forEach((r, i) => r.status === 'rejected' && console.warn(`  ${topic}: could not read ${feeds[i]} (${r.reason})`))
  if (headlines.length === 0) return []

  const picks = await pickHeadlines(topic, headlines)
  const stories: Story[] = []
  for (const headline of picks) {
    if (stories.length >= STORIES_PER_TOPIC) break
    const story = await writeCard(topic, headline, stories.length)
    if (story) stories.push(story)
  }
  console.log(`  ${topic}: ${stories.length} stories`)
  return stories
}

async function main() {
  console.log(`Making today's stories with ${MODEL}…`)
  const perTopic = await Promise.all(Object.entries(sources).map(([topic, feeds]) =>
    storiesFor(topic, feeds).catch((error) => {
      console.warn(`  ${topic}: failed (${error})`)
      return [] as Story[]
    }),
  ))
  const stories = perTopic.flat()
  if (stories.length < 4) {
    // Keep yesterday's file rather than shipping an empty feed.
    throw new Error(`Only ${stories.length} stories were made, so public/stories.json was left unchanged.`)
  }
  await writeFile(OUTPUT_FILE, JSON.stringify({ generatedAt: new Date().toISOString(), stories }, null, 2) + '\n')
  console.log(`Saved ${stories.length} stories to public/stories.json`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
