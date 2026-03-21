# NewsCore - System Architecture with Editorial Guidelines

## Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                      RSS FEEDS (10 Sources)                      │
│                                                                   │
│  Indian (High Priority):              International:            │
│  • Times of India                     • BBC World              │
│  • The Hindu                          • Reuters                │
│  • India Today                        • Al Jazeera             │
│  • Indian Express                                               │
│  • NDTV                                                          │
└─────────────────────┬───────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────────┐
│              GET /api/news (RSS Fetch & Parse)                  │
│                     ↓                                            │
│  Fetches latest stories from all sources                        │
│  Returns: NewsItem[] with title, summary, source                │
│  Cache: 600 seconds (ISR)                                       │
└─────────────────────┬───────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────────┐
│          POST /api/summarize (Editorial Filtering)              │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Calculate India Relevance Score (0-100)                 │   │
│  │                                                         │   │
│  │ ✅ HIGH-IMPACT Keywords (+30 pts):                    │   │
│  │    Oil, inflation, rupee, trade, budget, war,         │   │
│  │    military, policy, exports, imports, GDP            │   │
│  │                                                         │   │
│  │ ✅ India Mentions (+35 pts):                          │   │
│  │    Modi, government, Delhi, etc.                       │   │
│  │                                                         │   │
│  │ ✅ Neighboring Conflicts (+30 pts):                   │   │
│  │    Pakistan, China, border, Kashmir                    │   │
│  │                                                         │   │
│  │ ❌ Deprioritized Keywords (-40 pts):                  │   │
│  │    Generic AI/Tech news without India angle            │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Call Claude API for AI Summary                          │   │
│  │                                                         │   │
│  │ Prompt includes:                                        │   │
│  │ • Editorial Guidelines (focus on economy, policy,      │   │
│  │   conflicts, energy, environment)                       │   │
│  │ • India-specific analysis requirement                  │   │
│  │ • Factual, simple language mandate                     │   │
│  │ • No opinions (only [INSIGHT] labels allowed)          │   │
│  │                                                         │   │
│  │ Returns: {                                              │   │
│  │   whatHappened: "...",         // 2-3 sentences        │   │
│  │   whyItMatters: "...",         // India impact focus   │   │
│  │   whatHappensNext: "..."       // Timeline & next steps │   │
│  │ }                                                       │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Generate India Context                                  │   │
│  │                                                         │   │
│  │ Examples:                                               │   │
│  │ 🛢️  May impact India's energy security & import costs │   │
│  │ 📊 Direct impact on inflation, consumer prices, RBI    │   │
│  │ 💱 Affects rupee value, export competitiveness        │   │
│  │ 🔄 May impact Indian exports & trade partnerships     │   │
│  │ ⚖️  Requires government response & policy changes      │   │
│  │ 🛡️  Critical for border security & stability          │   │
│  │ 🌏 Affects India-China relations & strategic position  │   │
│  │ 🤝 Important for India-US strategic partnership        │   │
│  │ 🌎 Impacts diaspora, defense, energy security         │   │
│  │ 🌍 Environmental impact on agriculture, water          │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                   │
│  Cache: 6 hours (to minimize API calls)                          │
│  Batching: 3 concurrent requests (rate limiting)                 │
└─────────────────────┬───────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Enhanced NewsItem Object                      │
│                                                                   │
│  {                                                               │
│    id: string,                                                   │
│    title: string,                                               │
│    link: string,                                                │
│    source: string,                                              │
│    category: string,                                            │
│    publishedAt: string,                                         │
│    summary: string,                                             │
│    imageUrl: string?,                                           │
│                                    ← NEW FIELDS ↓               │
│    indiaRelevance: 0-100,  // Relevance score                  │
│    indiaContext: string,   // 🛢️ 📊 💱 etc.                   │
│    aiSummary: {                                                 │
│      whatHappened: string,                                      │
│      whyItMatters: string,        // ← India-focused!          │
│      whatHappensNext: string                                    │
│    },                                                            │
│    isAISummarized: boolean                                      │
│  }                                                               │
└─────────────────────┬───────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Frontend Display (React)                      │
│                                                                   │
│  Page Structure:                                                 │
│  ┌────────────────────────────────────────────────────────┐    │
│  │ Navbar: Category filters, Search, Subscribe           │    │
│  ├────────────────────────────────────────────────────────┤    │
│  │ Ticker: Market data (real-time)                        │    │
│  ├────────────────────────────────────────────────────────┤    │
│  │ Hero: Featured story (highest India relevance)         │    │
│  ├────────────────────────────────────────────────────────┤    │
│  │ Main Layout (2-column):                                │    │
│  │ Left:                   Right:                         │    │
│  │ • Featured Card         • AI Pulse Widget              │    │
│  │ • Grid (4 latest)       • Trending (5 items)           │    │
│  │                         • Newsletter signup            │    │
│  └────────────────────────────────────────────────────────┘    │
│                                                                   │
│  Story Card Shows:                                               │
│  ┌────────────────────────────────────────────────────────┐    │
│  │ [Source] 2h ago                          India: 78% 🟢│    │
│  ├────────────────────────────────────────────────────────┤    │
│  │ Story Title Here                                       │    │
│  │ Brief summary (first 200 chars)                        │    │
│  │                                                        │    │
│  │ What Happened               Why It Matters            │    │
│  │ 2-3 sentences of facts      🛢️ Impact explanation     │    │
│  │                                                        │    │
│  │ What Happens Next                                      │    │
│  │ Timeline & consequences                                │    │
│  │                                                        │    │
│  │ 🤖 AI-Summarized                                      │    │
│  └────────────────────────────────────────────────────────┘    │
│                                                                   │
│  Relevance Badge Color Coding:                                   │
│  🔴 RED (80-100)     = CRITICAL for India                      │
│  🟢 GREEN (60-80)    = HIGH relevance                          │
│  🟠 ORANGE (40-60)   = MODERATE relevance                      │
│  ⚪ GRAY (<40)       = LOW relevance                           │
└─────────────────────────────────────────────────────────────────┘
```

---

## Editorial Filtering Logic

```
Story Arrives from RSS
    │
    ├─ Check content against HIGH-IMPACT keywords
    │  (economy, policy, conflicts, energy, trade)
    │  ✅ MATCH → Score +30 pts
    │  ❌ NO MATCH → Continue
    │
    ├─ Check for India mentions
    │  ✅ MATCH → Score +35 pts
    │  ❌ NO MATCH → Continue
    │
    ├─ Check for neighboring conflicts
    │  ✅ MATCH → Score +30 pts
    │  ❌ NO MATCH → Continue
    │
    ├─ Check for DEPRIORITIZED keywords (AI/tech)
    │  ✅ MATCH + NO INDIA CONTEXT → Score -40 pts
    │  ❌ MATCH + HAS INDIA CONTEXT → Score +15 pts
    │
    └─ FINAL SCORE (0-100)
       │
       ├─ 80-100: 🔴 CRITICAL → Top of feed
       ├─ 60-80:  🟢 HIGH → Featured prominently
       ├─ 40-60:  🟠 MODERATE → Standard display
       └─ <40:    ⚪ LOW → Shown but ranked last
```

---

## Example: Three Stories Score Comparison

### Story 1: Oil Price Rise 📈
```
Title: "OPEC Cuts Oil Production by 1.5M Barrels Per Day"

Keyword Analysis:
✅ HIGH-IMPACT keyword: "oil"              → +30 pts
✅ HIGH-IMPACT keyword: "production cut"   → +30 pts
✅ Economic impact: Import cost driver      → +15 pts

TOTAL: 75 → 🟢 HIGH (Displayed prominently)

India Context: 🛢️ May impact India's energy security,
              import costs, and inflation
```

### Story 2: ChatGPT Feature Update 🤖
```
Title: "OpenAI Launches New ChatGPT Features"

Keyword Analysis:
❌ DEPRIORITIZE keyword: "openai"          → -40 pts
❌ NO India mention                         → 0 pts
❌ NO market impact mentioned               → 0 pts

TOTAL: -40 → ⚪ MINIMAL (Shown at bottom if at all)

India Context: (None - too generic)
```

### Story 3: India Budget Announcement 🏛️
```
Title: "India Cabinet Approves ₹1.2L Crore Defence Budget"

Keyword Analysis:
✅ India mention: "India", "Cabinet"      → +35 pts
✅ HIGH-IMPACT keyword: "budget"           → +30 pts
✅ HIGH-IMPACT keyword: "defence"          → +30 pts
✅ Government policy focus                 → +15 pts

TOTAL: 110 → 100 (capped) → 🔴 CRITICAL

India Context: ⚖️ Requires government response and
              strategic policy alignment
```

---

## Scoring Formula Reference

```
Base Score = 0

IF India Entity Present:
  Score += 35

IF Neighboring Conflict Keywords:
  Score += 30

IF HIGH-IMPACT Keywords (multiply by count):
  • Economy: oil, inflation, rupee, trade, GDP
  • Policy: budget, government, regulation
  • Conflict: war, military, sanctions
  • Energy: fuel, renewable, power
  Score += MIN(30, keyword_count × 6)

IF Generic AI/Tech + NO India Context:
  Score -= 40

FINAL = MAX(0, MIN(100, Score))
```

---

## Key System Properties

| Property | Value | Reason |
|----------|-------|--------|
| **Source Count** | 10 | Balance international + Indian |
| **Items per Source** | 5 | ~50 stories per refresh |
| **Cache Duration** | 6 hours | Minimize API costs |
| **Concurrent Requests** | 3 | API rate limiting |
| **Relevance Scale** | 0-100 | Easy to understand |
| **Summary Length** | 2-3 sentences | Scannable, professional |
| **Refresh Interval** | 600s (ISR) | Always fresh content |

---

## Quality Assurance Checklist

✅ Editorial guidelines embedded in code
✅ High-impact topics prioritized
✅ Generic AI/tech deprioritized
✅ India-specific context mandatory
✅ Factual, simple language enforced
✅ Three-part structure required
✅ Emoji context indicators added
✅ Build verified (0 errors, 0 warnings)
✅ TypeScript validation passed
✅ API key security fixed

---

**Result**: A professional news intelligence system that delivers
only what matters to Indian audiences, with AI summaries
focused on impact and actionable insights.
