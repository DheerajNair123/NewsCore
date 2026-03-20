# NewsCore - Professional AI-Powered News Summarizer

A professional-grade news summarizer specifically designed for Indian audiences, providing intelligent analysis of geopolitical events through AI-generated summaries and India-relevance scoring.

## Features

### 🤖 AI-Powered Summaries
Every news story is analyzed and summarized into three key sections:
- **What Happened** - Factual description of the event
- **Why It Matters** - Significance and context
- **What Happens Next** - Potential consequences and timeline

### 🇮🇳 India-Centric Intelligence
- **India Relevance Scoring (0-100)**: Every story is scored for relevance to Indian audiences
- **India-Specific Context**: Automatic generation of India impact assessment
- **Integrated Indian News Sources**: Times of India, The Hindu, India Today, Indian Express, NDTV

### 📊 Real-Time Analytics
- **Global Stress Index**: AI-calculated metrics on:
  - India Focus percentage
  - Average India Relevance
  - AI-Analyzed coverage
- **Trending Analysis**: Real-time trending stories with India relevance indicators

### 🎨 Professional Dark Theme UI
- Premium dark-themed interface optimized for reading
- Color-coded relevance badges (Green: Critical, Orange: High, Gray: Low)
- Responsive design for all devices
- Market ticker with live data

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Anthropic Claude API key (free tier available)

### Installation

1. **Clone and setup:**
```bash
cd newscore
npm install
```

2. **Configure environment variables:**
```bash
cp .env.example .env.local
```

3. **Add your Anthropic API key to `.env.local`:**
```env
ANTHROPIC_API_KEY=sk-ant-...
ENABLE_AI_SUMMARIES=true
NEXT_PUBLIC_AI_SERVICE=claude
```

Get your free API key: [https://console.anthropic.com](https://console.anthropic.com)

4. **Run the development server:**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## How It Works

### Data Flow
```
RSS Feeds (10+ sources)
    ↓
Fetch & Parse (src/lib/rss.ts)
    ↓
Calculate India Relevance (src/lib/indiaContext.ts)
    ↓
Claude API Summarization (src/lib/summarizer.ts)
    ↓
Display with Rankings (src/components/*)
```

### News Sources

**Indian News (High Priority):**
- Times of India
- The Hindu
- India Today
- Indian Express
- NDTV

**International (Geopolitical Context):**
- BBC World
- Reuters
- Al Jazeera

### India Relevance Scoring

Stories are scored based on:
- Direct India mentions (+30 pts)
- Neighboring countries/regions (+25 pts)
- Geopolitical keywords (+20 pts)
- Economic impact keywords (+15 pts)
- Security/defense keywords (+10 pts)

Total: 0-100 scale, automatically generated

## Architecture

### Key Components

| File | Purpose |
|------|---------|
| `src/lib/rss.ts` | RSS feed fetching and parsing |
| `src/lib/indiaContext.ts` | India relevance calculation |
| `src/lib/summarizer.ts` | Claude API integration |
| `src/app/api/summarize/route.ts` | Summarization endpoint |
| `src/hooks/useNewsData.ts` | Data fetching hook |
| `src/components/NewsSummary.tsx` | Three-part summary display |
| `src/components/IndiaRelevance.tsx` | Relevance badge |
| `src/app/page.tsx` | Main news page |

### API Endpoints

**GET `/api/news`**
- Fetches raw news from all RSS sources
- Response: NewsItem array
- Cache: 600 seconds (ISR)

**POST `/api/summarize`**
- Processes news items through Claude API
- Calculates India relevance scores
- Generates context and AI summaries
- Request: `{ items: NewsItem[] }`
- Response: Enhanced NewsItem array with summaries and relevance

## Configuration

### Environment Variables

```env
# Required: Claude API Key
ANTHROPIC_API_KEY=sk-ant-...

# Feature: Enable AI summarization
ENABLE_AI_SUMMARIES=true

# Service: Which AI to use (claude or openai)
NEXT_PUBLIC_AI_SERVICE=claude

# Cache: Summary cache duration (milliseconds)
SUMMARY_CACHE_DURATION=21600000  # 6 hours

# Limits: Max items per RSS source
MAX_ITEMS_PER_SOURCE=5

# Cache: ISR revalidation time (seconds)
NEXT_ISR_REVALIDATE=600
```

## Development

### Available Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm start          # Run production build
npm run lint       # Run ESLint
```

### Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── news/route.ts          # RSS feed endpoint
│   │   └── summarize/route.ts     # AI summarization endpoint
│   ├── page.tsx                   # Main news page
│   ├── layout.tsx                 # Root layout
│   └── globals.css                # Global styles
├── components/
│   ├── NewsCard.tsx               # News item display
│   ├── NewsSummary.tsx            # AI summary display
│   ├── IndiaRelevance.tsx         # Relevance badge
│   ├── CategoryTabs.tsx           # Category filter
│   └── ui/                        # UI primitives
├── hooks/
│   └── useNewsData.ts             # Data fetching hook
├── lib/
│   ├── rss.ts                     # RSS parsing
│   ├── indiaContext.ts            # India scoring
│   ├── summarizer.ts              # Claude API
│   └── utils.ts                   # Utilities
└── layouts/

```

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repo to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## Performance Considerations

- **Caching**: AI summaries cached for 6 hours to minimize API calls
- **Batching**: Parallel summarization with rate limiting (3 concurrent)
- **ISR**: News data refreshed every 10 minutes
- **Image Optimization**: Next.js Image component with external domain config
- **Code Splitting**: Automatic by Next.js

## API Rate Limits

When using Claude API:
- Hobby/Free tier: Limited calls (check Anthropic documentation)
- Pro tier: Higher limits
- Enterprise: Custom limits

## Troubleshooting

### No news showing up
1. Check `ANTHROPIC_API_KEY` is set correctly
2. Verify RSS feeds are accessible
3. Check browser console for errors
4. Test `/api/news` endpoint directly

### Summaries not generating
1. Verify API key is valid
2. Check Claude API usage in console
3. Watch server logs for error messages
4. Ensure `ENABLE_AI_SUMMARIES=true`

### Performance issues
1. Clear browser cache
2. Reduce `MAX_ITEMS_PER_SOURCE` if needed
3. Check network tab for slow API calls
4. Monitor Anthropic API usage

## Contributing

This is a professional news aggregator. Contributions welcome for:
- New news sources
- India relevance algorithm improvements
- UI/UX enhancements
- Performance optimizations

## License

MIT

## Support

For issues, questions, or feature requests:
- Check the documentation above
- Review GitHub issues
- Consult Next.js documentation

---

**NewsCore**: Professional intelligence briefing for the Indian audience. *What happened, why it matters, what happens next.*
