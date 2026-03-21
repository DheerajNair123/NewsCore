import { NewsItem, AISummary } from './rss';

// Simple in-memory cache for summaries
const summaryCache = new Map<string, { summary: AISummary; timestamp: number }>();
const CACHE_DURATION = 6 * 60 * 60 * 1000; // 6 hours

interface SummaryRequest {
  title: string;
  content: string;
  source?: string;
}

interface SummaryResponse {
  whatHappened: string;
  whyItMatters: string;
  whatHappensNext: string;
}

/**
 * Summarize a news item into three key components using Claude API
 */
export async function summarizeNews(newsItem: NewsItem): Promise<AISummary | null> {
  try {
    // Check cache first
    const cached = getCachedSummary(newsItem.id);
    if (cached) {
      return cached;
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      console.warn('ANTHROPIC_API_KEY not configured, skipping AI summarization');
      return null;
    }

    const summary = await callClaudeAPI({
      title: newsItem.title,
      content: newsItem.summary || '',
      source: newsItem.source
    });

    // Cache the result
    cacheSummary(newsItem.id, summary);

    return summary;
  } catch (error) {
    console.error('Summarization error for', newsItem.title, error);
    return null;
  }
}

/**
 * Summarize multiple news items
 */
export async function summarizeNewsBatch(
  items: NewsItem[]
): Promise<Map<string, AISummary>> {
  const summaries = new Map<string, AISummary>();

  // Parallel processing with a concurrency limit to respect API rate limits
  const CONCURRENCY = 3;
  for (let i = 0; i < items.length; i += CONCURRENCY) {
    const batch = items.slice(i, i + CONCURRENCY);
    const results = await Promise.allSettled(
      batch.map(item => summarizeNews(item))
    );

    results.forEach((result, index) => {
      if (result.status === 'fulfilled' && result.value) {
        summaries.set(batch[index].id, result.value);
      }
    });

    // Small delay between batches to be respectful to API
    if (i + CONCURRENCY < items.length) {
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  }

  return summaries;
}

/**
 * Call Claude API for summarization
 */
async function callClaudeAPI(request: SummaryRequest): Promise<AISummary> {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY!,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 800,
      system: `You are a professional news analyst specializing in geopolitical and economic analysis for Indian readers.

EDITORIAL GUIDELINES:
1. Focus ONLY on recent, high-impact news relevant to India
2. Prioritize: economy, government policy, global conflicts, oil/energy prices, inflation, trade, environment
3. Avoid deep coverage of AI/technology topics unless directly impacting India's economy
4. Keep summaries CONCISE and FACTUAL - no fluff or speculation
5. Focus on side effects and direct impact on India: economic, political, environmental, social, geopolitical
6. Use simple, professional language (like a news app)
7. Do NOT include opinions - only insights clearly labeled as [INSIGHT]

FORMAT STRICT REQUIREMENTS:
Return ONLY valid JSON with these three keys:
{
  "whatHappened": "2-3 sentences of factual event description",
  "whyItMatters": "2-3 sentences on India-specific impact and why this matters to Indian readers",
  "whatHappensNext": "2-3 sentences on timeline, consequences, and next steps"
}

FOCUS AREAS FOR INDIA:
- How does this affect India's economy, inflation, forex, or growth?
- Does this impact India's geopolitical position, security, or foreign relations?
- Environmental or trade implications for India?
- Government policy response needed?
- Impact on Indian businesses, jobs, or consumer prices?

EXCLUDE OR MINIMIZE:
- Generic global market moves without India impact
- AI/Tech news unless it's about India's tech sector or chip supply
- Celebrity or entertainment news
- Sports unless major national event

Return response in JSON format ONLY.`,
      messages: [
        {
          role: 'user',
          content: `Please summarize this news article for an Indian audience:

Title: ${request.title}
Source: ${request.source || 'Unknown'}

Article summary:
${request.content}

Provide the summary in JSON format with the three required sections.`
        }
      ]
    })
  });

  if (!response.ok) {
    throw new Error(`Claude API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();

  // Extract text from Claude response
  const text = data.content[0]?.text || '';

  // Parse JSON from response
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('Could not parse JSON response from Claude');
  }

  const parsed = JSON.parse(jsonMatch[0]) as SummaryResponse;

  return {
    whatHappened: parsed.whatHappened || 'Unable to summarize',
    whyItMatters: parsed.whyItMatters || 'Significance unclear',
    whatHappensNext: parsed.whatHappensNext || 'Consequences to be determined'
  };
}

/**
 * Cache management
 */
function getCachedSummary(id: string): AISummary | null {
  const cached = summaryCache.get(id);
  if (!cached) return null;

  // Check if cache has expired
  if (Date.now() - cached.timestamp > CACHE_DURATION) {
    summaryCache.delete(id);
    return null;
  }

  return cached.summary;
}

function cacheSummary(id: string, summary: AISummary): void {
  summaryCache.set(id, {
    summary,
    timestamp: Date.now()
  });
}

/**
 * Clear cache (useful for testing)
 */
export function clearSummaryCache(): void {
  summaryCache.clear();
}
