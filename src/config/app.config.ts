/**
 * NewsCore - Global Application Configuration
 *
 * Central configuration for the entire application including API endpoints,
 * cache settings, feature flags, and editorial guidelines.
 */

import type { AppConfig, FeatureFlags, EditorialConfig } from '@/types';

/**
 * Application-wide configuration
 * Override these values in environment-specific config files
 */
export const appConfig: AppConfig = {
  api: {
    newsEndpoint: process.env.NEXT_PUBLIC_API_NEWS || '/api/news',
    summarizeEndpoint: process.env.NEXT_PUBLIC_API_SUMMARIZE || '/api/summarize',
    tickerEndpoint: process.env.NEXT_PUBLIC_API_TICKER || '/api/ticker',
    timeout: parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '30000'),
    retries: parseInt(process.env.NEXT_PUBLIC_API_RETRIES || '3'),
  },

  cache: {
    enabled: process.env.NEXT_PUBLIC_CACHE_ENABLED !== 'false',
    defaultTTL: 600, // 10 minutes
    newsCache: parseInt(process.env.NEXT_PUBLIC_NEWS_CACHE_TTL || '1800'), // 30 minutes
    summaryCache: parseInt(process.env.NEXT_PUBLIC_SUMMARY_CACHE_TTL || '21600'), // 6 hours
  },

  ai: {
    provider: (process.env.NEXT_PUBLIC_AI_PROVIDER || 'claude') as 'claude' | 'openai' | 'local',
    apiKey: process.env.ANTHROPIC_API_KEY || '',
    model: process.env.NEXT_PUBLIC_AI_MODEL || 'claude-3-5-sonnet-20241022',
    temperature: parseFloat(process.env.NEXT_PUBLIC_AI_TEMPERATURE || '0.7'),
    maxTokens: parseInt(process.env.NEXT_PUBLIC_AI_MAX_TOKENS || '1000'),
  },

  editorial: {
    priorityKeywords: [
      'india',
      'modi',
      'government',
      'policy',
      'budget',
      'economy',
      'inflation',
      'rupee',
      'dollar',
      'trade',
      'oil',
      'energy',
      'war',
      'conflict',
      'pakistan',
      'china',
      'border',
      'security',
      'environment',
      'monsoon',
      'climate',
    ],
    deprioritizedKeywords: [
      'artificial intelligence',
      'ai',
      'robot',
      'machine learning',
      'startup',
      'tech news',
      'cryptocurrency',
      'blockchain',
      'nft',
      'metaverse',
      'entertainment',
      'celebrity',
      'sports',
    ],
    indiaFocusWeight: 1.5,
    relevanceScoringRules: [
      {
        pattern: ['india', 'modi', 'government announcement'],
        points: 35,
        category: 'political',
      },
      {
        pattern: ['pakistan', 'china', 'border', 'kashmir'],
        points: 30,
        category: 'security',
      },
      {
        pattern: ['oil', 'inflation', 'rupee', 'trade', 'stock market'],
        points: 30,
        category: 'economic',
      },
      {
        pattern: ['war', 'conflict', 'sanctions', 'geopolitical'],
        points: 15,
        category: 'political',
      },
      {
        pattern: ['terrorism', 'cyber', 'defense', 'security'],
        points: 15,
        category: 'security',
      },
      {
        pattern: ['ai', 'artificial intelligence', 'startup', 'tech'],
        points: -40,
        category: 'economic',
      },
    ],
  },
};

/**
 * Feature flags - control what features are enabled
 */
export const featureFlags: FeatureFlags = {
  enableAISummaries: process.env.NEXT_PUBLIC_ENABLE_AI_SUMMARIES !== 'false',
  enableIndiaRelevance: process.env.NEXT_PUBLIC_ENABLE_INDIA_RELEVANCE !== 'false',
  enableAnalytics: process.env.NEXT_PUBLIC_ENABLE_ANALYTICS !== 'false',
  enableNewsletterSignup: process.env.NEXT_PUBLIC_ENABLE_NEWSLETTER !== 'false',
  betaFeatures: process.env.NEXT_PUBLIC_BETA_FEATURES === 'true',
};

/**
 * News sources configuration
 */
export const newsSources = [
  // Indian sources
  {
    id: 'toi',
    name: 'Times of India',
    feedUrl: 'https://feeds.timesofindia.indiatimes.com/toi-home-news-feed',
    country: 'IN' as const,
    category: 'news' as const,
    priority: 5,
  },
  {
    id: 'thehindu',
    name: 'The Hindu',
    feedUrl: 'https://feeds.thehindu.com/thehindu/national/?output=rss',
    country: 'IN' as const,
    category: 'news' as const,
    priority: 5,
  },
  {
    id: 'indiatoday',
    name: 'India Today',
    feedUrl: 'https://indiatoday.intoday.in/feeds/latest/news.xml',
    country: 'IN' as const,
    category: 'news' as const,
    priority: 4,
  },
  {
    id: 'indianexpress',
    name: 'Indian Express',
    feedUrl: 'https://feeds.indianexpress.com/latest/news',
    country: 'IN' as const,
    category: 'news' as const,
    priority: 4,
  },
  {
    id: 'ndtv',
    name: 'NDTV',
    feedUrl: 'https://feeds.ndtv.com/ndtv/india.xml',
    country: 'IN' as const,
    category: 'news' as const,
    priority: 4,
  },

  // International sources
  {
    id: 'bbc',
    name: 'BBC World',
    feedUrl: 'http://feeds.bbc.co.uk/news/world/rss.xml',
    country: 'UK' as const,
    category: 'news' as const,
    priority: 4,
  },
  {
    id: 'reuters',
    name: 'Reuters',
    feedUrl: 'https://www.reuters.com/finance',
    country: 'US' as const,
    category: 'business' as const,
    priority: 5,
  },
  {
    id: 'aljazeera',
    name: 'Al Jazeera',
    feedUrl: 'https://www.aljazeera.com/xml/rss/all.xml',
    country: 'AE' as const,
    category: 'news' as const,
    priority: 3,
  },
];

/**
 * Category definitions
 */
export const categories = ['All', 'India', 'Global', 'War', 'Economy'] as const;

/**
 * Environment detection
 */
export const environment = {
  isDevelopment: process.env.NODE_ENV === 'development',
  isProduction: process.env.NODE_ENV === 'production',
  isTest: process.env.NODE_ENV === 'test',
};

/**
 * Validation helper for configuration
 */
export const validateConfig = (): void => {
  if (!appConfig.ai.apiKey && appConfig.ai.provider === 'claude') {
    console.warn(
      'ANTHROPIC_API_KEY is not set. AI summarization will be disabled.'
    );
  }
};
