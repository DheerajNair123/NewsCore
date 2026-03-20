// Keywords and patterns that indicate India relevance
const INDIA_ENTITIES = [
  'india', 'indian', 'delhi', 'mumbai', 'bangalore', 'new delhi',
  'modi', 'jaishankar', 'rajnath', 'nirmala', 'foreign office',
  'congress', 'bjp', 'lok sabha', 'rajya sabha'
];

const NEIGHBORING_CONFLICTS = [
  'pakistan', 'china', 'bangladesh', 'nepal', 'bhutan', 'sri lanka',
  'myanmar', 'afghanistan', 'tibet', 'kashmir', 'indo-pacific',
  'uighur', 'uyghur', 'xinjiang', 'south china sea', 'taiwan',
  'indo-china', 'mekong'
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

const ECONOMIC_KEYWORDS = [
  'oil', 'gold', 'rupee', 'inflation', 'exports', 'imports',
  'forex', 'currency', 'brent', 'crude', 'energy',
  'infrastructure', 'trade', 'commerce', 'market',
  'investment', 'gdp', 'growth'
];

const SECURITY_KEYWORDS = [
  'terrorism', 'terror', 'isis', 'militants', 'insurgency',
  'cyber', 'hacking', 'surveillance', 'security',
  'border', 'infiltration', 'army', 'coast guard'
];

/**
 * Calculate India relevance score (0-100) based on content keywords
 */
export function calculateIndiaRelevance(title: string, summary?: string): number {
  const content = `${title} ${summary || ''}`.toLowerCase();
  let score = 0;

  // Direct India mention = +30 points
  if (INDIA_ENTITIES.some(keyword => content.includes(keyword))) {
    score += 30;
  }

  // Neighboring country/region conflicts = +25 points
  if (NEIGHBORING_CONFLICTS.some(keyword => content.includes(keyword))) {
    score += 25;
  }

  // Geopolitical keywords = +20 points
  const geopoliticalMatches = GEOPOLITICAL_KEYWORDS.filter(keyword =>
    content.includes(keyword)
  );
  if (geopoliticalMatches.length > 0) {
    score += Math.min(20, geopoliticalMatches.length * 5);
  }

  // Economic impact keywords = +15 points
  const economicMatches = ECONOMIC_KEYWORDS.filter(keyword =>
    content.includes(keyword)
  );
  if (economicMatches.length > 0) {
    score += Math.min(15, economicMatches.length * 3);
  }

  // Security keywords = +10 points
  if (SECURITY_KEYWORDS.some(keyword => content.includes(keyword))) {
    score += 10;
  }

  return Math.min(100, score);
}

/**
 * Generate India-specific context about why this story matters
 */
export function generateIndiaContext(
  title: string,
  summary?: string,
  relevanceScore?: number
): string | undefined {
  if (!relevanceScore || relevanceScore < 30) return undefined;

  const content = `${title} ${summary || ''}`.toLowerCase();

  // Check for specific patterns and generate context
  if (content.includes('india') || content.includes('delhi') || content.includes('modi')) {
    return 'Direct relevance to India\'s government and policy';
  }

  if (content.includes('pakistan')) {
    return 'Potential implications for India-Pakistan relations and regional security';
  }

  if (content.includes('china') || content.includes('tibet') || content.includes('xinjiang')) {
    return 'Affects India-China relations and border stability';
  }

  if (content.includes('united states') || content.includes('us') || content.includes('america')) {
    return 'Important for India\'s strategic partnerships and economic relations';
  }

  if (
    content.includes('oil') || content.includes('gas') ||
    content.includes('energy') || content.includes('crude')
  ) {
    return 'May impact India\'s energy security and import costs';
  }

  if (content.includes('trade') || content.includes('export') || content.includes('tariff')) {
    return 'Could affect Indian businesses and trade partnerships';
  }

  if (content.includes('middle east') || content.includes('gulf')) {
    return 'Impacts Indian diaspora, defense partnerships, and energy security';
  }

  if (
    content.includes('terrorist') || content.includes('terror') ||
    content.includes('militants') || content.includes('isis')
  ) {
    return 'Potential security implications for India and the region';
  }

  if (content.includes('supply chain') || content.includes('semiconductor')) {
    return 'May affect India\'s technology and manufacturing sectors';
  }

  return 'Relevant for India\'s broader geopolitical and economic interests';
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
