import Parser from 'rss-parser';

const parser = new Parser({
  customFields: {
    item: ['media:content', 'media:thumbnail']
  }
});

export interface AISummary {
  whatHappened: string;
  whyItMatters: string;
  whatHappensNext: string;
}

export interface NewsItem {
  id: string;
  title: string;
  link: string;
  source: string;
  category: string;
  publishedAt: string;
  summary?: string;
  imageUrl?: string;
  aiSummary?: AISummary;
  indiaRelevance?: number;
  indiaContext?: string;
  isAISummarized?: boolean;
}

interface RSSSource {
  url: string;
  name: string;
  category: string;
  priority?: 'high' | 'medium' | 'low';
  regionFocus?: string;
}

export const RSS_SOURCES: RSSSource[] = [
  // Indian News Sources - PRIORITY
  {
    url: 'https://timesofindia.indiatimes.com/rss/india',
    name: 'Times of India',
    category: 'India',
    priority: 'high',
    regionFocus: 'India'
  },
  {
    url: 'https://feeds.thehindu.co.in/news/national/',
    name: 'The Hindu',
    category: 'India',
    priority: 'high',
    regionFocus: 'India'
  },
  {
    url: 'https://www.indiatoday.in/rss/home',
    name: 'India Today',
    category: 'India',
    priority: 'high',
    regionFocus: 'India'
  },
  {
    url: 'https://feeds.indianexpress.com/nation/',
    name: 'Indian Express',
    category: 'India',
    priority: 'medium',
    regionFocus: 'India'
  },
  {
    url: 'https://www.ndtv.com/india/feed',
    name: 'NDTV',
    category: 'India',
    priority: 'medium',
    regionFocus: 'India'
  },
  // International Sources - For Geopolitical Context
  {
    url: 'https://feeds.bbci.co.uk/news/world/rss.xml',
    name: 'BBC World',
    category: 'Global',
    priority: 'high'
  },
  {
    url: 'https://feeds.reuters.com/reuters/worldNews',
    name: 'Reuters World',
    category: 'Global',
    priority: 'high'
  },
  {
    url: 'https://www.aljazeera.com/xml/rss/all.xml',
    name: 'Al Jazeera',
    category: 'Global',
    priority: 'medium'
  },
  // War & Conflict Focused
  {
    url: 'https://feeds.bbci.co.uk/news/rss.xml',
    name: 'BBC News',
    category: 'War',
    priority: 'medium'
  },
  {
    url: 'https://feeds.reuters.com/reuters/topNews',
    name: 'Reuters Top News',
    category: 'War',
    priority: 'medium'
  },
];

export async function fetchAllNews(): Promise<NewsItem[]> {
  const allItems: NewsItem[] = [];

  const results = await Promise.allSettled(
    RSS_SOURCES.map(async (source) => {
      const feed = await parser.parseURL(source.url);
      return feed.items.slice(0, 5).map((item): NewsItem => ({
        id: `${source.name}-${item.link}`,
        title: item.title || '',
        link: item.link || '',
        source: source.name,
        category: source.category,
        publishedAt: item.pubDate || new Date().toISOString(),
        summary: item.contentSnippet?.slice(0, 200) || '',
        imageUrl: (item as any)['media:content']?.$.url || 
                  (item as any)['media:thumbnail']?.$.url || 
                  undefined,
      }));
    })
  );

  results.forEach((result) => {
    if (result.status === 'fulfilled') {
      allItems.push(...result.value);
    }
  });

  return allItems.sort((a, b) => 
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}