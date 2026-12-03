// Where Novi's daily stories come from: one or more free RSS news feeds per topic.
// To change a source, swap the URL. Any standard RSS feed works.

export const sources: Record<string, string[]> = {
  Sports: ['https://feeds.bbci.co.uk/sport/rss.xml'],
  Technology: ['https://feeds.bbci.co.uk/news/technology/rss.xml'],
  Food: ['https://rss.nytimes.com/services/xml/rss/nyt/DiningandWine.xml'],
  Business: ['https://feeds.bbci.co.uk/news/business/rss.xml'],
  Culture: ['https://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml'],
  Science: ['https://feeds.bbci.co.uk/news/science_and_environment/rss.xml'],
  Travel: ['https://rss.nytimes.com/services/xml/rss/nyt/Travel.xml'],
  World: ['https://feeds.bbci.co.uk/news/world/rss.xml'],
}
