'use client';

/**
 * NewsCore - Home Page (Refactored for Enterprise)
 *
 * Main landing page of the NewsCore application.
 * Composed of reusable, properly typed components following enterprise patterns.
 *
 * Architecture:
 * - Component Composition: Uses extracted components for maintainability
 * - Separation of Concerns: UI logic separated from data fetching
 * - Type Safety: Full TypeScript with proper interfaces
 * - Performance: Single hook for data fetching with caching
 * - Accessibility: Semantic HTML and ARIA labels
 */

'use client';

import React, { useState } from 'react';
import { useNewsData } from '@/hooks/useNewsData';
import { categories } from '@/config/app.config';

// Layout Components
import { Navbar, Ticker, Footer, CategoryNav } from '@/components';

// Section Components
import { Hero, AIPulse, TrendingPanel, Newsletter } from '@/components';

// Card Components
import { FeaturedCard, GridCard } from '@/components';

// Styles
import './styles/index.css';

/**
 * Main Home Page Component
 *
 * Responsibilities:
 * 1. Manage active category state
 * 2. Fetch news data via custom hook
 * 3. Display loading/error states
 * 4. Compose all page sections
 */
export default function Home() {
  const [activeCategory, setActiveCategory] = useState(0);
  const categoryName = categories[activeCategory] as string || 'All';
  const { featured, grid, loading, error } = useNewsData(categoryName);

  // Error handling
  if (error) {
    return (
      <div className="newscore-page error-state">
        <Navbar activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
        <div className="error-container">
          <h1>Something went wrong</h1>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="newscore-page">
      {/* Header Section */}
      <Navbar activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
      <Ticker />

      {/* Hero Section */}
      <Hero />

      {/* Category Navigation */}
      <CategoryNav activeCategory={activeCategory} onCategoryChange={setActiveCategory} />

      {/* Main Content */}
      <main className="main-content">
        <div className="main-layout">
          {/* Primary Content Area */}
          <div className="content-primary">
            {/* Top Stories Section */}
            <section aria-label="Top stories">
              <div className="section-header">
                <span className="section-label">Top Stories</span>
                <div className="section-line" />
              </div>

              {loading ? (
                <div className="loading-state">
                  <p>Loading news...</p>
                </div>
              ) : (
                <>
                  {/* Featured Story */}
                  <FeaturedCard story={featured} isLoading={loading} />

                  {/* Latest Stories Grid */}
                  <section aria-label="Latest stories">
                    <div className="section-header">
                      <span className="section-label">Latest</span>
                      <div className="section-line" />
                    </div>

                    <div className="cards-grid">
                      {grid.map((story) => (
                        <GridCard
                          key={story.id}
                          story={story}
                          onClick={() => {
                            // Track analytics
                            console.log('Story clicked:', story.id);
                          }}
                        />
                      ))}
                    </div>
                  </section>
                </>
              )}
            </section>
          </div>

          {/* Sidebar */}
          <aside className="sidebar" role="complementary">
            <AIPulse stories={grid} />
            <TrendingPanel stories={grid} />
            <Newsletter />
          </aside>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg: #080a0d;
          --surface: #0f1217;
          --surface-2: #161b22;
          --border: rgba(255,255,255,0.07);
          --border-strong: rgba(255,255,255,0.12);
          --text: #f0f2f5;
          --muted: #6b7585;
          --accent: #ef4444;
          --font-display: 'Playfair Display', Georgia, serif;
          --font-body: 'DM Sans', sans-serif;
          --font-mono: 'DM Mono', monospace;
        }

        body { background: var(--bg); color: var(--text); font-family: var(--font-body); }

        /* Noise texture overlay */
        body::before {
          content: '';
          position: fixed;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 9999;
          opacity: 0.4;
        }

        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.85); }
        }
        @keyframes ticker-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }

        .newscore-page { min-height: 100vh; }

        /* NAVBAR */
        .navbar {
          position: sticky; top: 0; z-index: 100;
          background: rgba(8, 10, 13, 0.92);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border);
          padding: 0 40px;
          display: flex; align-items: center; justify-content: space-between;
          height: 64px;
        }
        .navbar-logo { display: flex; align-items: center; gap: 10px; }
        .navbar-logo h1 {
          font-family: var(--font-display);
          font-size: 22px; font-weight: 900;
          letter-spacing: -0.5px;
        }
        .live-badge {
          display: flex; align-items: center; gap: 5px;
          background: rgba(239,68,68,0.12);
          border: 1px solid rgba(239,68,68,0.3);
          border-radius: 4px;
          padding: 2px 8px;
          font-family: var(--font-mono);
          font-size: 10px; font-weight: 500;
          color: #ef4444;
          letter-spacing: 1px;
        }
        .live-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #ef4444;
          animation: pulse-dot 1.4s ease-in-out infinite;
        }
        .navbar-nav { display: flex; gap: 32px; }
        .navbar-nav a {
          font-size: 13px; font-weight: 500;
          color: var(--muted);
          text-decoration: none;
          letter-spacing: 0.3px;
          cursor: pointer;
          transition: color 0.2s;
          position: relative;
          padding-bottom: 2px;
        }
        .navbar-nav a:hover, .navbar-nav a.active { color: var(--text); }
        .navbar-nav a.active::after {
          content: '';
          position: absolute; bottom: -2px; left: 0; right: 0;
          height: 1px; background: var(--accent);
        }
        .navbar-right { display: flex; align-items: center; gap: 16px; }
        .search-btn {
          background: var(--surface-2);
          border: 1px solid var(--border-strong);
          border-radius: 8px;
          padding: 7px 14px;
          color: var(--muted);
          font-family: var(--font-body);
          font-size: 13px;
          cursor: pointer;
          display: flex; align-items: center; gap: 8px;
          transition: all 0.2s;
        }
        .search-btn:hover { border-color: rgba(255,255,255,0.2); color: var(--text); }
        .sub-btn {
          background: var(--accent);
          border: none; border-radius: 8px;
          padding: 7px 16px;
          color: white; font-family: var(--font-body);
          font-size: 13px; font-weight: 600;
          cursor: pointer; transition: opacity 0.2s;
        }
        .sub-btn:hover { opacity: 0.85; }

        /* TICKER */
        .ticker {
          background: var(--surface);
          border-bottom: 1px solid var(--border);
          height: 36px; overflow: hidden;
          display: flex; align-items: center;
        }
        .ticker-label {
          flex-shrink: 0;
          padding: 0 16px;
          font-family: var(--font-mono);
          font-size: 10px; font-weight: 500;
          letter-spacing: 1.5px;
          color: var(--accent);
          border-right: 1px solid var(--border-strong);
          height: 100%; display: flex; align-items: center;
        }
        .ticker-track { overflow: hidden; flex: 1; }
        .ticker-inner {
          display: flex; gap: 60px;
          white-space: nowrap;
          animation: ticker-scroll 40s linear infinite;
          padding: 0 30px;
        }
        .ticker-item {
          font-size: 12px; color: var(--muted);
          display: flex; align-items: center; gap: 10px;
          flex-shrink: 0;
        }
        .ticker-item span { color: var(--text); }
        .ticker-sep { color: var(--border-strong); }

        /* HERO */
        .hero {
          position: relative; height: 70vh; min-height: 520px;
          overflow: hidden;
        }
        .hero-image-wrap { position: absolute; inset: 0; }
        .hero-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(
            105deg,
            rgba(8,10,13,0.97) 0%,
            rgba(8,10,13,0.85) 40%,
            rgba(8,10,13,0.4) 70%,
            rgba(8,10,13,0.2) 100%
          );
        }
        .hero-content {
          position: relative; z-index: 2;
          height: 100%; display: flex; flex-direction: column;
          justify-content: flex-end;
          padding: 0 60px 60px;
          max-width: 820px;
          animation: fadeUp 0.7s ease both;
        }
        .hero-tag {
          display: inline-flex; align-items: center; gap: 6px;
          background: var(--accent);
          border-radius: 3px;
          padding: 3px 10px;
          font-family: var(--font-mono);
          font-size: 10px; font-weight: 500;
          letter-spacing: 1.5px;
          color: white;
          margin-bottom: 18px;
          width: fit-content;
        }
        .hero-title {
          font-family: var(--font-display);
          font-size: clamp(32px, 4.5vw, 54px);
          font-weight: 900;
          line-height: 1.1;
          letter-spacing: -1px;
          margin-bottom: 18px;
          max-width: 700px;
        }
        .hero-summary {
          font-size: 16px; color: rgba(240,242,245,0.7);
          line-height: 1.65; max-width: 560px; margin-bottom: 28px;
        }
        .hero-meta {
          display: flex; align-items: center; gap: 20px;
          font-size: 12px; color: var(--muted);
          font-family: var(--font-mono);
        }
        .hero-meta span { display: flex; align-items: center; gap: 6px; }
        .meta-dot { width: 3px; height: 3px; border-radius: 50%; background: var(--muted); }
        .hero-cta {
          display: inline-flex; align-items: center; gap: 8px;
          background: var(--text); color: var(--bg);
          border: none; border-radius: 8px;
          padding: 11px 22px;
          font-family: var(--font-body); font-size: 14px; font-weight: 600;
          cursor: pointer; transition: all 0.2s;
          text-decoration: none; margin-top: 28px; width: fit-content;
        }
        .hero-cta:hover { background: rgba(240,242,245,0.85); transform: translateY(-1px); }
        .hero-cta svg { transition: transform 0.2s; }
        .hero-cta:hover svg { transform: translateX(3px); }

        /* CATEGORY TABS */
        .category-bar {
          border-bottom: 1px solid var(--border);
          padding: 0 60px;
          display: flex; align-items: center;
          gap: 0;
        }
        .cat-tab {
          padding: 14px 20px;
          font-size: 13px; font-weight: 500;
          color: var(--muted); cursor: pointer;
          border-bottom: 2px solid transparent;
          transition: all 0.2s; letter-spacing: 0.2px;
          position: relative; top: 1px;
        }
        .cat-tab:hover { color: var(--text); }
        .cat-tab.active { color: var(--text); border-bottom-color: var(--accent); }

        /* MAIN LAYOUT */
        .main-layout {
          max-width: 1380px; margin: 0 auto;
          padding: 48px 40px;
          display: grid;
          grid-template-columns: 1fr 340px;
          gap: 48px;
        }

        /* SECTION HEADER */
        .section-header {
          display: flex; align-items: center; gap: 12px;
          margin-bottom: 24px;
        }
        .section-label {
          font-family: var(--font-mono);
          font-size: 10px; font-weight: 500;
          letter-spacing: 2px;
          color: var(--muted);
          text-transform: uppercase;
        }
        .section-line {
          flex: 1; height: 1px;
          background: var(--border);
        }

        /* FEATURED CARD */
        .featured-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 16px; overflow: hidden;
          display: grid; grid-template-columns: 1fr 1fr;
          transition: border-color 0.25s, transform 0.25s;
          cursor: pointer;
          margin-bottom: 36px;
        }
        .featured-card:hover {
          border-color: var(--border-strong);
          transform: translateY(-2px);
        }
        .featured-img { position: relative; min-height: 320px; }
        .featured-body {
          padding: 36px 36px 32px;
          display: flex; flex-direction: column;
          justify-content: space-between;
        }
        .card-tag {
          display: inline-flex;
          font-family: var(--font-mono);
          font-size: 10px; font-weight: 500;
          letter-spacing: 1.5px;
          padding: 2px 8px;
          border-radius: 3px;
          margin-bottom: 16px;
          width: fit-content;
        }
        .featured-title {
          font-family: var(--font-display);
          font-size: 26px; font-weight: 800;
          line-height: 1.2; letter-spacing: -0.3px;
          margin-bottom: 14px;
        }
        .featured-summary {
          font-size: 14px; color: rgba(240,242,245,0.6);
          line-height: 1.65;
          flex: 1;
        }
        .card-meta {
          display: flex; align-items: center; gap: 12px;
          margin-top: 24px;
          font-family: var(--font-mono);
          font-size: 11px; color: var(--muted);
        }

        /* GRID CARDS */
        .cards-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .grid-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 14px; overflow: hidden;
          cursor: pointer;
          transition: border-color 0.25s, transform 0.25s;
        }
        .grid-card:hover {
          border-color: var(--border-strong);
          transform: translateY(-2px);
        }
        .grid-card-img { position: relative; height: 180px; }
        .grid-card-body { padding: 20px; }
        .grid-card-title {
          font-family: var(--font-display);
          font-size: 17px; font-weight: 700;
          line-height: 1.3; letter-spacing: -0.2px;
          margin-bottom: 8px;
        }
        .grid-card-summary {
          font-size: 13px; color: rgba(240,242,245,0.55);
          line-height: 1.6;
        }
        .grid-card-meta {
          display: flex; align-items: center; gap: 8px;
          margin-top: 16px;
          font-family: var(--font-mono);
          font-size: 10px; color: var(--muted);
        }

        /* SIDEBAR */
        .sidebar { display: flex; flex-direction: column; gap: 28px; }

        /* AI PULSE */
        .ai-pulse-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 14px; overflow: hidden;
        }
        .ai-pulse-header {
          padding: 18px 20px 14px;
          border-bottom: 1px solid var(--border);
          display: flex; align-items: center; gap: 8px;
        }
        .ai-pulse-title {
          font-family: var(--font-mono);
          font-size: 10px; font-weight: 500;
          letter-spacing: 2px; text-transform: uppercase;
          color: var(--muted);
        }
        .ai-badge {
          margin-left: auto;
          background: rgba(59,130,246,0.15);
          border: 1px solid rgba(59,130,246,0.3);
          border-radius: 4px;
          padding: 1px 7px;
          font-family: var(--font-mono);
          font-size: 9px; letter-spacing: 1px;
          color: #60a5fa;
        }
        .ai-pulse-body { padding: 18px 20px; display: flex; flex-direction: column; gap: 16px; }
        .pulse-item-label {
          display: flex; justify-content: space-between;
          margin-bottom: 6px;
          font-size: 12px; color: rgba(240,242,245,0.65);
        }
        .pulse-value {
          font-family: var(--font-mono);
          font-size: 12px; font-weight: 500;
        }
        .pulse-bar-bg {
          height: 4px; background: rgba(255,255,255,0.06);
          border-radius: 2px; overflow: hidden;
        }
        .pulse-bar-fill {
          height: 100%; border-radius: 2px;
          transition: width 1s ease;
        }

        /* TRENDING */
        .trending-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 14px; overflow: hidden;
        }
        .trending-header {
          padding: 18px 20px 14px;
          border-bottom: 1px solid var(--border);
          display: flex; align-items: center; justify-content: space-between;
        }
        .trending-title {
          font-family: var(--font-mono);
          font-size: 10px; font-weight: 500;
          letter-spacing: 2px; text-transform: uppercase;
          color: var(--muted);
        }
        .trending-list { padding: 8px 0; }
        .trending-item {
          padding: 14px 20px;
          display: flex; align-items: flex-start; gap: 14px;
          border-bottom: 1px solid var(--border);
          cursor: pointer; transition: background 0.15s;
        }
        .trending-item:last-child { border-bottom: none; }
        .trending-item:hover { background: rgba(255,255,255,0.02); }
        .trending-num {
          font-family: var(--font-mono);
          font-size: 11px; color: var(--muted);
          flex-shrink: 0; padding-top: 1px;
        }
        .trending-text { flex: 1; }
        .trending-headline {
          font-size: 13px; font-weight: 500;
          line-height: 1.45; margin-bottom: 5px;
          color: rgba(240,242,245,0.85);
        }
        .trending-tag-pill {
          display: inline-flex;
          font-family: var(--font-mono);
          font-size: 9px; letter-spacing: 1px;
          padding: 1px 6px; border-radius: 3px;
          text-transform: uppercase;
        }

        /* NEWSLETTER */
        .newsletter-card {
          background: linear-gradient(135deg, var(--surface-2), var(--surface));
          border: 1px solid var(--border-strong);
          border-radius: 14px; padding: 22px;
          position: relative; overflow: hidden;
        }
        .newsletter-card::before {
          content: '';
          position: absolute; top: -40px; right: -40px;
          width: 120px; height: 120px;
          background: radial-gradient(circle, rgba(239,68,68,0.15), transparent 70%);
          border-radius: 50%;
        }
        .newsletter-label {
          font-family: var(--font-mono);
          font-size: 10px; letter-spacing: 2px;
          color: var(--accent); text-transform: uppercase;
          margin-bottom: 10px;
        }
        .newsletter-headline {
          font-family: var(--font-display);
          font-size: 18px; font-weight: 800;
          line-height: 1.25; letter-spacing: -0.2px;
          margin-bottom: 8px;
        }
        .newsletter-sub {
          font-size: 12px; color: var(--muted); line-height: 1.6;
          margin-bottom: 18px;
        }
        .newsletter-input-row { display: flex; gap: 8px; }
        .newsletter-input {
          flex: 1;
          background: rgba(255,255,255,0.05);
          border: 1px solid var(--border-strong);
          border-radius: 8px; padding: 9px 12px;
          color: var(--text); font-family: var(--font-body); font-size: 13px;
          outline: none; transition: border-color 0.2s;
        }
        .newsletter-input:focus { border-color: rgba(255,255,255,0.25); }
        .newsletter-input::placeholder { color: var(--muted); }
        .newsletter-submit {
          background: var(--accent); border: none;
          border-radius: 8px; padding: 9px 16px;
          color: white; font-family: var(--font-body);
          font-size: 13px; font-weight: 600;
          cursor: pointer; transition: opacity 0.2s; flex-shrink: 0;
        }
        .newsletter-submit:hover { opacity: 0.85; }

        /* FOOTER */
        .footer {
          border-top: 1px solid var(--border);
          padding: 24px 60px;
          display: flex; align-items: center; justify-content: space-between;
        }
        .footer-logo {
          font-family: var(--font-display);
          font-size: 16px; font-weight: 900;
          letter-spacing: -0.3px;
        }
        .footer-copy {
          font-family: var(--font-mono);
          font-size: 11px; color: var(--muted);
        }
        .footer-links { display: flex; gap: 24px; }
        .footer-links a {
          font-size: 12px; color: var(--muted);
          text-decoration: none; cursor: pointer;
          transition: color 0.2s;
        }
        .footer-links a:hover { color: var(--text); }

        @media (max-width: 1100px) {
          .main-layout { grid-template-columns: 1fr; }
          .sidebar { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
          .newsletter-card { grid-column: 1 / -1; }
        }
        @media (max-width: 760px) {
          .featured-card { grid-template-columns: 1fr; }
          .cards-grid { grid-template-columns: 1fr; }
          .sidebar { grid-template-columns: 1fr; }
          .navbar { padding: 0 20px; }
          .main-layout { padding: 32px 20px; }
          .hero-content { padding: 0 24px 40px; }
          .category-bar { padding: 0 20px; gap: 0; overflow-x: auto; }
        }
      `}</style>

      <div className="newscore-page">
        <Navbar activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
        <Ticker />
        <Hero />
        <CategoryBar activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

        <main>
          <div className="main-layout">
            <div>
              <div className="section-header">
                <span className="section-label">Top Stories</span>
                <div className="section-line" />
              </div>
              {loading ? (
                <div style={{ textAlign: 'center', padding: '40px', color: 'var(--muted)' }}>
                  Loading news...
                </div>
              ) : (
                <>
                  <FeaturedCard story={featured} />
                  <div className="section-header">
                    <span className="section-label">Latest</span>
                    <div className="section-line" />
                  </div>
                  <div className="cards-grid">
                    {grid.map((s, i) => (
                      <GridCard key={i} story={s} />
                    ))}
                  </div>
                </>
              )}
            </div>

            <aside className="sidebar">
              <AIPulse items={grid} />
              <TrendingPanel items={grid} />
              <Newsletter />
            </aside>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}

/* ---- Navbar ---- */
function Navbar({ activeCategory, setActiveCategory }: any) {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <h1>NewsCore</h1>
        <div className="live-badge">
          <div className="live-dot" />
          LIVE
        </div>
      </div>
      <div className="navbar-nav">
        {categories.map((c, i) => (
          <a
            key={i}
            className={activeCategory === i ? "active" : ""}
            onClick={() => setActiveCategory(i)}
            style={{ cursor: 'pointer' }}
          >
            {c}
          </a>
        ))}
      </div>
      <div className="navbar-right">
        <button className="search-btn">
          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
          </svg>
          Search
        </button>
        <button className="sub-btn">Subscribe</button>
      </div>
    </nav>
  );
}

/* ---- Ticker ---- */
const initialTickerItems = [
  { label: "NIFTY 50", value: "24,312 \u25B2 0.4%" },
  { label: "USD/INR", value: "83.62 \u25BC 0.1%" },
  { label: "BRENT", value: "$97.40 \u25B2 1.8%" },
  { label: "GOLD", value: "$2,348 \u25B2 0.6%" },
  { label: "S&P 500", value: "5,218 \u25BC 0.3%" },
];

function Ticker() {
  const [items, setItems] = useState(initialTickerItems);

  useEffect(() => {
    async function fetchTicker() {
      try {
        const res = await fetch('/api/ticker', { 
          cache: 'force-cache',
          next: { revalidate: 3600 }
        });
        if (!res.ok) return;
        const data = await res.json();
        if (data.ticker && Array.isArray(data.ticker)) {
          setItems(data.ticker);
        }
      } catch (err) {
        console.error("Failed to update ticker:", err);
      }
    }

    // Fetch once on mount only - no polling
    fetchTicker();
  }, []);

  const doubled = [...items, ...items];

  return (
    <div className="ticker">
      <div className="ticker-label">MARKETS</div>
      <div className="ticker-track">
        <div className="ticker-inner">
          {doubled.map((t, i) => {
            const isUp = t.value.includes('\u25B2');
            const isDown = t.value.includes('\u25BC');
            const valueColor = isUp ? '#22c55e' : isDown ? '#ef4444' : 'var(--text)';
            
            return (
              <div className="ticker-item" key={i}>
                <span style={{ color: "var(--muted)" }}>{t.label}</span>
                <span style={{ color: valueColor }}>{t.value}</span>
                <span className="ticker-sep">·</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ---- Hero ---- */
function Hero() {
  return (
    <div className="hero">
      <div className="hero-image-wrap">
        <Image
          src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa"
          alt="Earth from space"
          fill priority
          className="object-cover"
        />
      </div>
      <div className="hero-overlay" />
      <div className="hero-content">
        <div className="hero-tag">
          <svg width="8" height="8" viewBox="0 0 8 8"><circle cx="4" cy="4" r="4" fill="white" /></svg>
          BREAKING
        </div>
        <h1 className="hero-title">Geopolitical Fault Lines Shift as Multiple Conflicts Escalate</h1>
        <p className="hero-summary">
          AI-curated briefing: Simultaneous flashpoints across three continents are straining global supply chains and diplomatic channels. Here's what it means for India.
        </p>
        <div className="hero-meta">
          <span>NewsCore Intelligence</span>
          <div className="meta-dot" />
          <span>4 min ago</span>
          <div className="meta-dot" />
          <span>6 min read</span>
        </div>
        <a className="hero-cta">
          Read Full Briefing
          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </div>
  );
}

/* ---- Category Bar ---- */
function CategoryBar({ activeCategory, setActiveCategory }: any) {
  return (
    <div className="category-bar">
      {categories.map((c, i) => (
        <div
          key={i}
          className={`cat-tab ${activeCategory === i ? "active" : ""}`}
          onClick={() => setActiveCategory(i)}
          style={{ cursor: 'pointer' }}
        >
          {c}
        </div>
      ))}
    </div>
  );
}

/* ---- Tag color util ---- */
const tagStyles: Record<string, { bg: string; color: string }> = {
  BREAKING: { bg: "rgba(239,68,68,0.15)", color: "#ef4444" },
  WAR:      { bg: "rgba(239,68,68,0.15)", color: "#ef4444" },
  ECONOMY:  { bg: "rgba(245,158,11,0.15)", color: "#f59e0b" },
  INDIA:    { bg: "rgba(34,197,94,0.15)",  color: "#22c55e" },
  GLOBAL:   { bg: "rgba(59,130,246,0.15)", color: "#60a5fa" },
};
function tagStyle(tag: string) {
  return tagStyles[tag] ?? { bg: "rgba(255,255,255,0.08)", color: "#94a3b8" };
}

/* ---- Featured Card ---- */
function FeaturedCard({ story }: any) {
  if (!story) {
    return (
      <div className="featured-card" style={{ opacity: 0.5 }}>
        <div className="featured-body" style={{ padding: '36px' }}>
          <p className="featured-summary">Loading featured story...</p>
        </div>
      </div>
    );
  }

  const ts = tagStyle(story.category?.toUpperCase() || 'GLOBAL');
  return (
    <a href={story.link} target="_blank" rel="noopener noreferrer" className="featured-card" style={{ textDecoration: 'none', color: 'inherit', cursor: 'pointer' }}>
      {story.imageUrl && (
        <div className="featured-img">
          <Image src={story.imageUrl} alt={story.title} fill className="object-cover" />
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to right, rgba(8,10,13,0.1), transparent)"
          }} />
        </div>
      )}
      <div className="featured-body">
        <div>
          <div className="card-tag" style={{ background: ts.bg, color: ts.color }}>
            {story.isAISummarized ? '🤖 AI-ANALYZED' : story.category?.toUpperCase() || 'NEWS'}
          </div>
          <h2 className="featured-title">{story.title}</h2>
          <p className="featured-summary">{story.summary || 'No summary available'}</p>
          {story.aiSummary && (
            <div style={{ marginTop: '16px', fontSize: '13px', color: 'rgba(240,242,245,0.7)' }}>
              <strong>What it means for India:</strong> {story.aiSummary.whyItMatters}
            </div>
          )}
        </div>
        <div className="card-meta">
          <span>{story.source}</span>
          <span style={{ color: "var(--border-strong)" }}>·</span>
          <span>{new Date(story.publishedAt).toLocaleDateString()}</span>
          {story.indiaRelevance && (
            <>
              <span style={{ color: "var(--border-strong)" }}>·</span>
              <span style={{ color: story.indiaRelevance > 60 ? '#22c55e' : '#f59e0b' }}>
                India Relevance: {story.indiaRelevance}%
              </span>
            </>
          )}
        </div>
      </div>
    </a>
  );
}

/* ---- Grid Card ---- */
function GridCard({ story }: any) {
  if (!story) return null;

  const ts = tagStyle(story.category?.toUpperCase() || 'GLOBAL');
  return (
    <a href={story.link} target="_blank" rel="noopener noreferrer" className="grid-card" style={{ textDecoration: 'none', color: 'inherit', cursor: 'pointer' }}>
      {story.imageUrl && (
        <div className="grid-card-img">
          <Image src={story.imageUrl} alt={story.title} fill className="object-cover" />
        </div>
      )}
      <div className="grid-card-body">
        <div className="card-tag" style={{ background: ts.bg, color: ts.color, marginBottom: "10px" }}>
          {story.isAISummarized ? '🤖 AI' : story.category?.toUpperCase() || 'NEWS'}
        </div>
        <h3 className="grid-card-title">{story.title}</h3>
        <p className="grid-card-summary">{story.summary || 'Click to read more'}</p>
        <div className="grid-card-meta">
          <span>{story.source}</span>
          <span style={{ color: "var(--border-strong)" }}>·</span>
          {story.indiaRelevance && (
            <span style={{ color: story.indiaRelevance > 60 ? '#22c55e' : '#f59e0b' }}>
              India: {story.indiaRelevance}%
            </span>
          )}
        </div>
      </div>
    </a>
  );
}

/* ---- AI Pulse Sidebar ---- */
function AIPulse({ items }: { items: any[] }) {
  // Calculate metrics based on actual news items
  const indiaFocus = items.length > 0
    ? Math.round((items.filter(i => i.indiaRelevance && i.indiaRelevance > 60).length / items.length) * 100)
    : 0;

  const avgRelevance = items.length > 0
    ? Math.round(items.reduce((sum, i) => sum + (i.indiaRelevance || 0), 0) / items.length)
    : 0;

  const aiSummarized = items.length > 0
    ? Math.round((items.filter(i => i.isAISummarized).length / items.length) * 100)
    : 0;

  return (
    <div className="ai-pulse-card">
      <div className="ai-pulse-header">
        <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#3b82f6", animation: "pulse-dot 1.8s ease-in-out infinite" }} />
        <span className="ai-pulse-title">Global Stress Index</span>
        <span className="ai-badge">AI</span>
      </div>
      <div className="ai-pulse-body">
        <div>
          <div className="pulse-item-label">
            <span>India Focus</span>
            <span className="pulse-value" style={{ color: "#22c55e" }}>{indiaFocus}%</span>
          </div>
          <div className="pulse-bar-bg">
            <div
              className="pulse-bar-fill"
              style={{ width: `${indiaFocus}%`, background: "#22c55e" }}
            />
          </div>
        </div>
        <div>
          <div className="pulse-item-label">
            <span>Avg Relevance</span>
            <span className="pulse-value" style={{ color: "#f59e0b" }}>{avgRelevance}%</span>
          </div>
          <div className="pulse-bar-bg">
            <div
              className="pulse-bar-fill"
              style={{ width: `${avgRelevance}%`, background: "#f59e0b" }}
            />
          </div>
        </div>
        <div>
          <div className="pulse-item-label">
            <span>AI Analyzed</span>
            <span className="pulse-value" style={{ color: "#3b82f6" }}>{aiSummarized}%</span>
          </div>
          <div className="pulse-bar-bg">
            <div
              className="pulse-bar-fill"
              style={{ width: `${aiSummarized}%`, background: "#3b82f6" }}
            />
          </div>
        </div>
        <p style={{ fontSize: "11px", color: "var(--muted)", lineHeight: 1.6, marginTop: 4 }}>
          Real-time analysis of {items.length} stories for India-focused geopolitical intelligence.
        </p>
      </div>
    </div>
  );
}

/* ---- Trending Panel ---- */
function TrendingPanel({ items }: { items: any[] }) {
  if (!items || items.length === 0) {
    return (
      <div className="trending-card">
        <div className="trending-header">
          <span className="trending-title">Trending Now</span>
          <span style={{ fontSize: "11px", color: "var(--muted)", fontFamily: "var(--font-mono)" }}>
            Loading...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="trending-card">
      <div className="trending-header">
        <span className="trending-title">Trending Now</span>
        <span style={{ fontSize: "11px", color: "var(--muted)", fontFamily: "var(--font-mono)" }}>
          Last 2h
        </span>
      </div>
      <div className="trending-list">
        {items.slice(0, 5).map((item, i) => {
          const ts = tagStyle(item.category?.toUpperCase() || 'GLOBAL');
          return (
            <div className="trending-item" key={i}>
              <span className="trending-num">{String(i + 1).padStart(2, '0')}</span>
              <div className="trending-text">
                <div className="trending-headline">{item.title}</div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '5px' }}>
                  <span
                    className="trending-tag-pill"
                    style={{ background: ts.bg, color: ts.color }}
                  >
                    {item.category?.toUpperCase()}
                  </span>
                  {item.indiaRelevance && item.indiaRelevance > 50 && (
                    <span style={{
                      fontSize: '9px',
                      padding: '1px 6px',
                      borderRadius: '3px',
                      background: 'rgba(34,197,94,0.15)',
                      color: '#22c55e',
                      textTransform: 'uppercase'
                    }}>
                      India {item.indiaRelevance}%
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---- Newsletter ---- */
function Newsletter() {
  return (
    <div className="newsletter-card">
      <div className="newsletter-label">Daily Briefing</div>
      <div className="newsletter-headline">Stay Ahead of the Story</div>
      <p className="newsletter-sub">
        AI-curated intelligence briefing every morning. No noise — only what matters.
      </p>
      <div className="newsletter-input-row">
        <input
          className="newsletter-input"
          type="email"
          placeholder="your@email.com"
        />
        <button className="newsletter-submit">Subscribe</button>
      </div>
    </div>
  );
}

/* ---- Footer ---- */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">NewsCore</div>
      <div className="footer-links">
        {["About", "Privacy", "Terms", "Contact"].map((l) => (
          <a key={l}>{l}</a>
        ))}
      </div>
      <div className="footer-copy">© 2025 NewsCore. All rights reserved.</div>
    </footer>
  );
}