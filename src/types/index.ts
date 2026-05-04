/**
 * NewsCore - Enterprise Type System
 *
 * Central location for all TypeScript interfaces, types, and enums.
 * Ensures type safety across the entire application.
 */

/**
 * News Story/Article entity with all metadata and AI analysis
 */
export interface NewsStory {
  id: string;
  title: string;
  summary: string;
  link: string;
  source: NewsSource;
  category: NewsCategory;
  imageUrl?: string;
  publishedAt: Date;
  content?: string;

  // AI Analysis
  isAISummarized: boolean;
  aiSummary?: AISummary;
  indiaRelevance: number; // 0-100 relevance score
}

/**
 * AI-generated summary with structured insights
 */
export interface AISummary {
  whatHappened: string;
  whyItMatters: string;
  whatHappensNext: string;
  keyFactors: string[];
  confidence: number; // 0-100
  generatedAt: Date;
}

/**
 * News source configuration
 */
export interface NewsSource {
  id: string;
  name: string;
  feedUrl: string;
  country: 'IN' | 'US' | 'UK' | 'AE';
  category: NewsSourceType;
  iconUrl?: string;
  priority: number; // 1-5 (5 = highest priority)
}

export type NewsSourceType = 'news' | 'business' | 'tech' | 'opinion';

/**
 * Available news categories
 */
export type NewsCategory = 'All' | 'India' | 'Global' | 'War' | 'Economy';

/**
 * Ticker/Market data
 */
export interface TickerItem {
  label: string;
  value: string;
  symbol?: string;
  trend?: 'up' | 'down' | 'neutral';
  percentageChange?: number;
}

/**
 * API response types
 */
export interface APIResponse<T> {
  success: boolean;
  data: T;
  error?: string;
  timestamp: Date;
}

export interface NewsListResponse extends APIResponse<NewsStory[]> {
  total: number;
  filtered: number;
}

export interface SummarizeResponse extends APIResponse<{
  stories: NewsStory[];
}> {}

export interface TickerResponse extends APIResponse<TickerItem[]> {}

/**
 * Application configuration
 */
export interface AppConfig {
  api: APIConfig;
  cache: CacheConfig;
  ai: AIConfig;
  editorial: EditorialConfig;
}

export interface APIConfig {
  newsEndpoint: string;
  summarizeEndpoint: string;
  tickerEndpoint: string;
  timeout: number;
  retries: number;
}

export interface CacheConfig {
  enabled: boolean;
  defaultTTL: number; // seconds
  newsCache: number;
  summaryCache: number;
}

export interface AIConfig {
  provider: 'claude' | 'openai' | 'local';
  apiKey: string;
  model: string;
  temperature: number;
  maxTokens: number;
}

export interface EditorialConfig {
  priorityKeywords: string[];
  deprioritizedKeywords: string[];
  indiaFocusWeight: number;
  relevanceScoringRules: ScoringRule[];
}

export interface ScoringRule {
  pattern: string[];
  points: number;
  category: 'economic' | 'political' | 'security' | 'environmental';
}

/**
 * UI/Component state types
 */
export interface NewsUIState {
  activeCategory: NewsCategory;
  loading: boolean;
  error?: string;
  sortBy: 'relevance' | 'date' | 'trending';
  filterMethod: 'strict' | 'balanced' | 'inclusive';
}

/**
 * Analytics event types
 */
export interface AnalyticsEvent {
  eventType: 'view' | 'click' | 'share' | 'subscribe';
  target: string;
  metadata?: Record<string, any>;
  timestamp: Date;
}

/**
 * Utility type for async operations
 */
export type AsyncResult<T> =
  | { status: 'pending' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error };

/**
 * Feature flags for gradual rollout
 */
export interface FeatureFlags {
  enableAISummaries: boolean;
  enableIndiaRelevance: boolean;
  enableAnalytics: boolean;
  enableNewsletterSignup: boolean;
  betaFeatures: boolean;
}
