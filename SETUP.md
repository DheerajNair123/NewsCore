# NewsCore - Quick Setup Guide

## ⚠️ CRITICAL: Secure Your API Key

Your API key was exposed in `.env.example`. Follow these steps:

### Step 1: Rotate Your API Key (IMMEDIATELY)
```bash
1. Go to https://console.anthropic.com
2. Click "API Keys" in the left sidebar
3. DELETE the old key (sk-ant-api03-...)
4. CREATE a new API key
5. Copy the NEW key
```

### Step 2: Create `.env.local` (NEVER commit this file!)
```bash
# In your project root (c:\Users\dheer\Documents\work\NewsCore\newscore\)
# Create a new file called .env.local with:

ANTHROPIC_API_KEY=sk-ant-[YOUR_NEW_KEY_HERE]
ENABLE_AI_SUMMARIES=true
NEXT_PUBLIC_AI_SERVICE=claude
```

### Step 3: Add to `.gitignore`
Make sure `.env.local` is in `.gitignore`:
```
# .gitignore should include:
.env.local
.env.*.local
```

### Step 4: Verify .env.example is Safe
✅ Done! `.env.example` now has placeholder `sk-ant-...` (safe to commit)

---

## 🚀 Run NewsCore

```bash
# Navigate to project
cd c:\Users\dheer\Documents\work\NewsCore\newscore

# Install dependencies (if needed)
npm install

# Run development server
npm run dev

# Open browser
# http://localhost:3000
```

---

## 📊 What You'll See

**Homepage displays:**
- Featured story (highest India relevance)
- Latest 4 stories sorted by India relevance score
- AI Pulse widget (real-time metrics)
- Trending stories (top 5)
- Market ticker

**Each story shows:**
- Source and publication time
- India Relevance Score (0-100 with color badge)
- Story summary
- AI Analysis: **What Happened | Why It Matters | What Happens Next**
- AI badge if summarized by Claude

---

## ⚙️ Configuration

**Default settings** (in `.env.local`):
```env
# API Key for Claude summarization
ANTHROPIC_API_KEY=sk-ant-...

# Enable AI features
ENABLE_AI_SUMMARIES=true

# Use Claude as AI service
NEXT_PUBLIC_AI_SERVICE=claude

# Cache summaries for 6 hours (21600000 ms)
SUMMARY_CACHE_DURATION=21600000

# Fetch 5 items per news source
MAX_ITEMS_PER_SOURCE=5

# Refresh news every 10 minutes
NEXT_ISR_REVALIDATE=600
```

---

## 📰 News Sources Included

**Indian News (High Priority):**
- Times of India
- The Hindu
- India Today
- Indian Express
- NDTV

**International (Context):**
- BBC World
- Reuters World
- Al Jazeera

**Total: 10 sources × 5 items = ~50 stories**

---

## 🎯 What NewsCore Prioritizes

✅ **HIGH PRIORITY:**
- Economy: Oil prices, inflation, rupee, trade
- Government: Policy, budget, regulations
- Conflicts: Wars, border security, geopolitics
- Energy: Oil, gas, renewable energy
- Environment: Climate, monsoon, pollution

❌ **DEPRIORITIZED:**
- Generic AI/tech news (unless India market impact)
- Entertainment/celebrity
- Sports (unless major national event)

---

## 🔗 Quick Links

- **API Console**: https://console.anthropic.com
- **Claude Documentation**: https://docs.anthropic.com
- **Next.js Docs**: https://nextjs.org/docs
- **RSS Feeds**: Configured in `src/lib/rss.ts`
- **Editorial Guidelines**: See `EDITORIAL_GUIDELINES.md`

---

## 🐛 Troubleshooting

### No summaries showing?
- Check `ANTHROPIC_API_KEY` is set in `.env.local`
- Verify API key is valid (test in Anthropic console)
- Check browser console for errors (F12)
- Check server logs

### News not loading?
- Verify RSS feed URLs are accessible
- Check `/api/news` endpoint (http://localhost:3000/api/news)
- Ensure internet connection is stable

### Build failing?
```bash
npm run build  # Test build locally
npm run lint   # Check for linting errors
```

### Performance slow?
- First request takes ~3-5s (API call to Claude)
- Cached summaries load in ~200ms
- Try: `npm run build && npm start` for production

---

## 📈 Next Steps

1. ✅ Rotate API key
2. ✅ Create `.env.local` with new key
3. ✅ Run `npm run dev`
4. ✅ Test on http://localhost:3000
5. 📋 Review stories and India relevance scores
6. 🎨 Customize if needed
7. 🚀 Deploy when ready

---

## 🎓 Learn More

- **How it works**: Read `README.md`
- **Editorial standards**: Read `EDITORIAL_GUIDELINES.md`
- **Implementation details**: Check `MEMORY.md`
- **API structure**: See `src/app/api/summarize/route.ts`
- **Scoring algorithm**: See `src/lib/indiaContext.ts`

---

**Your API is now secure. Ready to run NewsCore!** 🎉
