# NewsCore - Enterprise Architecture Documentation

## Overview

NewsCore is a professional-grade AI-powered news aggregator and summarizer platform designed specifically for Indian audiences. The application architecture is built on enterprise principles emphasizing **scalability, maintainability, type safety, and performance**.

## Architecture Principles

### 1. **Component-Based Architecture**
- **Separation of Concerns**: UI components are separated by responsibility
- **Reusability**: Components are designed to be reused across different pages
- **Composition**: Complex UI is built by composing smaller, focused components
- **Single Responsibility**: Each component has one primary responsibility

### 2. **Type Safety First**
- Full TypeScript coverage across codebase
- Centralized type definitions in `src/types/index.ts`
- Strict tsconfig settings for maximum type safety
- No `any` types; all unknowns explicitly typed

### 3. **Configuration Management**
- All configuration centralized in `src/config/`
- Design tokens in `design-tokens.ts` for consistent styling
- App config in `app.config.ts` for application settings
- Environment variables with validation

### 4. **Performance Optimization**
- ISR (Incremental Static Regeneration) for news feeds
- Caching strategy with configurable TTL
- Image optimization with Next.js built-in support
- Lazy loading and code splitting

## Directory Structure

```
src/
├── app/                      # Next.js 16+ app router
│   ├── api/                  # API routes
│   │   ├── news/route.ts     # News fetching
│   │   ├── summarize/route.ts # AI summarization
│   │   └── ticker/route.ts   # Market data
│   ├── styles/               # Global styles
│   │   └── index.css         # Centralized CSS
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Home page (refactored)
│   └── globals.css           # Next.js globals
│
├── components/               # React components
│   ├── index.ts              # Barrel exports
│   ├── layout/               # Layout components
│   │   ├── Navbar.tsx        # Header navigation
│   │   ├── Ticker.tsx        # Market ticker
│   │   ├── Footer.tsx        # Footer
│   │   └── CategoryNav.tsx   # Category tabs
│   ├── sections/             # Page sections
│   │   ├── Hero.tsx          # Hero section
│   │   └── Sidebar.tsx       # Sidebar components
│   ├── cards/                # Card components
│   │   ├── FeaturedCard.tsx  # Featured story
│   │   └── GridCard.tsx      # Grid cards
│   └── ui/                   # UI primitives
│       └── button.tsx        # Button component
│
├── config/                   # Configuration
│   ├── app.config.ts         # App configuration
│   └── design-tokens.ts      # Design system
│
├── hooks/                    # Custom React hooks
│   └── useNewsData.ts        # News data fetching
│
├── lib/                      # Utility functions
│   ├── rss.ts                # RSS parsing
│   ├── summarizer.ts         # AI summarization
│   ├── indiaContext.ts       # India relevance scoring
│   └── utils.ts              # General utilities
│
├── types/                    # TypeScript types
│   └── index.ts              # Centralized types
│
└── public/                   # Static assets
```

## Component Architecture

### Component Organization Patterns

#### 1. **Layout Components** (`components/layout/`)
Structural components that define page layout:
```tsx
// Example: Navbar
export const Navbar: React.FC<NavbarProps> = ({ activeCategory, onCategoryChange }) => {
  // Navigation logic
}
```

#### 2. **Section Components** (`components/sections/`)
Page sections with multiple related elements:
```tsx
// Example: Hero section with full layout
export const Hero: React.FC = () => {
  // Hero implementation
}
```

#### 3. **Card Components** (`components/cards/`)
Reusable card patterns for displaying content:
```tsx
// Example: Featured card
export const FeaturedCard: React.FC<FeaturedCardProps> = ({ story }) => {
  // Card implementation
}
```

## Data Flow

```
Page Component
    ↓
useNewsData Hook
    ↓
Fetch /api/news
    ↓
RSS Parser + AI Summarization
    ↓
Cache Layer
    ↓
Return Typed Data (NewsStory[])
    ↓
Render Components with Type Safety
```

## Type System

### Core Types

```typescript
// NewsStory - Main data entity
interface NewsStory {
  id: string;
  title: string;
  summary: string;
  link: string;
  source: NewsSource;
  category: NewsCategory;
  imageUrl?: string;
  publishedAt: Date;
  isAISummarized: boolean;
  aiSummary?: AISummary;
  indiaRelevance: number;
}

// AISummary - AI-generated insights
interface AISummary {
  whatHappened: string;
  whyItMatters: string;
  whatHappensNext: string;
  keyFactors: string[];
  confidence: number;
  generatedAt: Date;
}
```

## Design Token System

All styling uses centralized design tokens:

```typescript
// src/config/design-tokens.ts
export const colors = {
  background: '#080a0d',
  surface: '#0f1217',
  accent: '#ef4444',
  // ... more tokens
}

export const typography = {
  fonts: {
    display: "'Playfair Display', Georgia, serif",
    body: "'DM Sans', sans-serif",
    mono: "'DM Mono', monospace",
  },
  // ... more typography
}
```

## Configuration Management

### Environment Variables

```bash
# API Configuration
NEXT_PUBLIC_API_NEWS=/api/news
NEXT_PUBLIC_API_SUMMARIZE=/api/summarize
NEXT_PUBLIC_API_TIMEOUT=30000

# AI Configuration
ANTHROPIC_API_KEY=sk-ant-...
NEXT_PUBLIC_AI_MODEL=claude-3-5-sonnet-20241022
NEXT_PUBLIC_AI_TEMPERATURE=0.7

# Feature Flags
NEXT_PUBLIC_ENABLE_AI_SUMMARIES=true
NEXT_PUBLIC_ENABLE_INDIA_RELEVANCE=true
NEXT_PUBLIC_BETA_FEATURES=false

# Cache Configuration
NEXT_PUBLIC_CACHE_ENABLED=true
NEXT_PUBLIC_NEWS_CACHE_TTL=1800
```

## Performance Considerations

### Caching Strategy

1. **Client-Side Caching**: Hook-based caching with configurable TTL
2. **ISR Caching**: Next.js ISR for API routes (600s revalidation)
3. **Edge Caching**: CDN caching for static assets
4. **Database Query Caching**: Results cached in memory

### Image Optimization

- Next.js Image component with responsive sizes
- Automatic format conversion (WebP, AVIF)
- Lazy loading for below-fold images
- Priority loading for hero images

### Code Splitting

- Dynamic imports for heavy components
- Route-based code splitting
- Component lazy loading

## Styling Architecture

### CSS Organization

```css
/* Global styles structure */
:root { /* CSS Variables */ }
*     { /* Reset styles */ }
body  { /* Base styles */ }

/* Component Sections */
.navbar { ... }
.hero { ... }
.cards-grid { ... }
.sidebar { ... }

/* Responsive Breakpoints */
@media (max-width: 1100px) { ... }
@media (max-width: 760px) { ... }
@media (max-width: 480px) { ... }
```

## API Design

### Endpoint Structure

**GET `/api/news`**
- Returns: `NewsListResponse`
- Query params: `category`, `limit`, `offset`
- Caching: 30 minutes

**POST `/api/summarize`**
- Body: Array of news stories
- Returns: Stories with AI summaries
- Caching: 6 hours

**GET `/api/ticker`**
- Returns: `TickerResponse`
- Caching: 1 hour

## Error Handling

### Error Boundaries

```tsx
// Components have error states
{error ? (
  <ErrorState error={error} onRetry={handleRetry} />
) : (
  <NormalContent />
)}
```

### API Error Handling

- Graceful fallbacks for API failures
- Retry logic with exponential backoff
- User-friendly error messages
- Detailed console logging for debugging

## Testing Strategy

### Component Testing
- Unit tests for components with React Testing Library
- Props validation with TypeScript
- Snapshot tests for UI components

### Integration Testing
- API route testing
- Hook testing with custom test utilities
- End-to-end flows

### Performance Testing
- Lighthouse audits
- Bundle size monitoring
- Core Web Vitals tracking

## Deployment Considerations

### Environment Stages

1. **Development**: `npm run dev`
2. **Production**: `npm run build && npm run start`
3. **Staging**: Same as production with staging env vars

### CI/CD Pipeline

```
Push to repo
    ↓
Run linting & TypeScript checks
    ↓
Run tests
    ↓
Build verification
    ↓
Deploy to staging
    ↓
Manual approval
    ↓
Deploy to production
```

## Security

- No sensitive data in client-side code
- API keys in environment variables only
- CORS configuration for API routes
- Input validation on all endpoints
- XSS protection via Next.js defaults

## Monitoring & Analytics

### Key Metrics

- Page load time
- Time to interactive (TTI)
- Largest contentful paint (LCP)
- Cumulative layout shift (CLS)
- Number of API errors

### Logging

- Structured logging for API routes
- Client-side error tracking
- Performance monitoring
- Analytics event tracking

## Future Improvements

1. **Advanced Caching**: Redis integration for distributed caching
2. **Real-time Updates**: WebSocket integration for live news
3. **Advanced Analytics**: Detailed user behavior tracking
4. **A/B Testing**: Feature flag-based experimentation
5. **Internationalization**: Multi-language support
6. **Mobile App**: React Native companion app

## References

- [Next.js Documentation](https://nextjs.org/docs)
- [React Best Practices](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Web Accessibility Guidelines](https://www.w3.org/WAI/)
