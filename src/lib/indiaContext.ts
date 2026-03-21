// Keywords and patterns that indicate India relevance
const INDIA_ENTITIES = [
  'india', 'indian', 'delhi', 'mumbai', 'bangalore', 'new delhi',
  'modi', 'jaishankar', 'rajnath', 'nirmala', 'sitharaman',
  'congress', 'bjp', 'lok sabha', 'rajya sabha', 'rbi', 'sebi'
];

const NEIGHBORING_CONFLICTS = [
  'pakistan', 'china', 'bangladesh', 'nepal', 'bhutan', 'sri lanka',
  'myanmar', 'afghanistan', 'tibet', 'kashmir', 'indo-pacific',
  'uighur', 'uyghur', 'xinjiang', 'south china sea', 'taiwan',
  'indo-china', 'mekong', 'himalayas', 'ladakh'
];

// HIGH-PRIORITY: Economy, policy, conflicts, energy, inflation, trade
const HIGH_IMPACT_KEYWORDS = [
  // Economic impacts (30pts)
  'oil price', 'brent crude', 'inflation', 'rupee', 'forex', 'gdp',
  'exports', 'imports', 'trade war', 'tariff', 'deficit', 'surplus',
  'interest rate', 'rbi', 'currency', 'market crash', 'stock market',

  // Government policy (25pts)
  'policy', 'government', 'cabinet', 'parliament', 'budget', 'tax',
  'regulation', 'ministry', 'niti aayog', 'goods and services tax', 'gst',

  // Global conflicts (25pts)
  'war', 'conflict', 'military', 'defense', 'army', 'naval', 'border',
  'ceasefire', 'peace talks', 'sanctions', 'embargo', 'blockade',

  // Energy security (25pts)
  'oil', 'gas', 'energy', 'coal', 'power', 'electricity', 'renewable',
  'solar', 'wind', 'fuel', 'petrol', 'diesel', 'lng', 'opec',

  // Trade & commerce (20pts)
  'trade', 'commerce', 'exports', 'imports', 'merchant', 'shipping',
  'port', 'logistics', 'supply chain', 'fta', 'agreement',

  // Environmental (15pts)
  'climate', 'pollution', 'monsoon', 'flood', 'drought', 'water',
  'environment', 'renewable', 'emission', 'carbon', 'sustainability'
];

// LOW-PRIORITY: Deprioritize AI/tech unless India-specific market impact
const DEPRIORITIZE_KEYWORDS = [
  'ai', 'artificial intelligence', 'chatgpt', 'openai', 'technology',
  'startup', 'app', 'software', 'coding', 'machine learning'
  // Unless paired with "india", "indian", "market", "sector"
];

const GEOPOLITICAL_KEYWORDS = [
  'military', 'defense', 'army', 'naval', 'airforce',
  'sanctions', 'embargo', 'trade war', 'tariff',
  'diplomacy', 'summit', 'foreign minister',
  'supply chain', 'semiconductor', 'rare earth',
  'strategic partnership', 'alliance', 'bloc',
  'humanitarian crisis', 'refugee', 'conflict',
  'missile', 'nuclear', 'weapon', 'drone'
];

const SECURITY_KEYWORDS = [
  'terrorism', 'terror', 'isis', 'militants', 'insurgency',
  'cyber', 'hacking', 'surveillance', 'security',
  'border', 'infiltration', 'army', 'coast guard', 'defence'
];

/**
 * Calculate India relevance score (0-100) based on content keywords
 * Prioritizes: economy, policy, conflicts, energy, inflation, trade, environment
 * Deprioritizes: generic AI/tech unless India-specific
 */
export function calculateIndiaRelevance(title: string, summary?: string): number {
  const content = `${title} ${summary || ''}`.toLowerCase();
  let score = 0;

  // Check if this is a deprioritized topic without India context
  const hasDeprioritizedKeyword = DEPRIORITIZE_KEYWORDS.some(kw => content.includes(kw));
  const hasIndiaContext = INDIA_ENTITIES.some(kw => content.includes(kw));

  if (hasDeprioritizedKeyword && !hasIndiaContext && !content.includes('market') && !content.includes('sector')) {
    // Generic AI/tech without India angle - reduce score by 40%
    score -= 40;
  }

  // Direct India mention = +35 points
  if (INDIA_ENTITIES.some(keyword => content.includes(keyword))) {
    score += 35;
  }

  // Neighboring country/region conflicts = +30 points
  if (NEIGHBORING_CONFLICTS.some(keyword => content.includes(keyword))) {
    score += 30;
  }

  // HIGH-IMPACT keywords (economy, policy, conflicts, energy) = +25-30 points
  const highImpactMatches = HIGH_IMPACT_KEYWORDS.filter(keyword =>
    content.includes(keyword)
  );
  if (highImpactMatches.length > 0) {
    score += Math.min(30, highImpactMatches.length * 6);
  }

  // Geopolitical keywords = +15 points
  const geopoliticalMatches = GEOPOLITICAL_KEYWORDS.filter(keyword =>
    content.includes(keyword)
  );
  if (geopoliticalMatches.length > 0) {
    score += Math.min(15, geopoliticalMatches.length * 3);
  }

  // Security keywords = +15 points
  if (SECURITY_KEYWORDS.some(keyword => content.includes(keyword))) {
    score += 15;
  }

  return Math.max(0, Math.min(100, score));
}

/**
 * Generate India-specific context about why this story matters
 * Focus: Economic, policy, geopolitical impacts on India
 */
export function generateIndiaContext(
  title: string,
  summary?: string,
  relevanceScore?: number
): string | undefined {
  if (!relevanceScore || relevanceScore < 30) return undefined;

  const content = `${title} ${summary || ''}`.toLowerCase();

  // ECONOMY IMPACTS - Most important for India
  if (content.includes('oil') || content.includes('crude') || content.includes('energy')) {
    return '🛢️ May impact India\'s energy security, import costs, and inflation';
  }

  if (content.includes('inflation') || content.includes('price') || content.includes('rate')) {
    return '📊 Direct impact on India\'s inflation, consumer prices, and RBI policy';
  }

  if (content.includes('rupee') || content.includes('forex') || content.includes('currency')) {
    return '💱 Affects Indian rupee value, exports competitiveness, and import costs';
  }

  if (content.includes('export') || content.includes('import') || content.includes('trade')) {
    return '🔄 May impact Indian exports, trade partnerships, and business competitiveness';
  }

  // GOVERNMENT POLICY
  if (content.includes('policy') || content.includes('government') || content.includes('parliament')) {
    return '⚖️ Requires government response and potential policy changes in India';
  }

  // GEOPOLITICAL/SECURITY
  if (content.includes('pakistan') || content.includes('border') || content.includes('security')) {
    return '🛡️ Critical for India\'s border security and regional stability';
  }

  if (content.includes('china') || content.includes('tibet') || content.includes('ladakh')) {
    return '🌏 Affects India-China relations and strategic position in Asia';
  }

  if (content.includes('united states') || content.includes('us ') || content.includes('america')) {
    return '🤝 Important for India\'s strategic partnership and defense ties';
  }

  if (content.includes('middle east') || content.includes('gulf')) {
    return '🌎 Impacts Indian diaspora, defense partnerships, and energy security';
  }

  // ENVIRONMENT/CLIMATE
  if (content.includes('climate') || content.includes('monsoon') || content.includes('flood') || content.includes('pollution')) {
    return '🌍 Environmental impact on India\'s agriculture, water, and climate patterns';
  }

  // CONFLICT/WAR
  if (content.includes('war') || content.includes('military') || content.includes('conflict')) {
    return '⚠️ Geopolitical instability affecting India\'s strategic interests and alliances';
  }

  return '🔍 Relevant for India\'s economic and geopolitical outlook';
}

/**
 * Get a brief label for relevance level
 */
export function getRelevanceLabel(score: number): string {
  if (score >= 80) return 'Critical for India';
  if (score >= 60) return 'High relevance';
  if (score >= 40) return 'Moderate relevance';
  if (score >= 30) return 'Low relevance';
  return 'Minimal relevance';
}

/**
 * Get color coding for relevance badge
 */
export function getRelevanceColor(score: number): { bg: string; text: string } {
  if (score >= 80) {
    return { bg: 'rgba(239,68,68,0.15)', text: '#ef4444' }; // Red - Critical
  }
  if (score >= 60) {
    return { bg: 'rgba(34,197,94,0.15)', text: '#22c55e' }; // Green - High
  }
  if (score >= 40) {
    return { bg: 'rgba(245,158,11,0.15)', text: '#f59e0b' }; // Orange - Moderate
  }
  return { bg: 'rgba(148,163,184,0.15)', text: '#94a3b8' }; // Gray - Low
}
