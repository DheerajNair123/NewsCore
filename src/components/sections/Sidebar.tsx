/**
 * NewsCore - Sidebar Components
 *
 * Right-side sidebar components including AI Pulse metrics,
 * Trending stories, and Newsletter signup.
 */

'use client';

import React from 'react';
import type { NewsStory } from '@/types';

interface SidebarProps {
  stories: NewsStory[];
}

/**
 * AI Pulse Card - Analytics and metrics about news content
 * Shows India focus, average relevance, and AI analysis percentage
 */
export const AIPulse: React.FC<SidebarProps> = ({ stories = [] }) => {
  const indiaFocus = stories.length > 0
    ? Math.round(
        (stories.filter((s) => s.indiaRelevance && s.indiaRelevance > 60).length /
          stories.length) *
          100
      )
    : 0;

  const avgRelevance = stories.length > 0
    ? Math.round(
        stories.reduce((sum, s) => sum + (s.indiaRelevance || 0), 0) /
          stories.length
      )
    : 0;

  const aiSummarized = stories.length > 0
    ? Math.round(
        (stories.filter((s) => s.isAISummarized).length / stories.length) * 100
      )
    : 0;

  return (
    <aside className="ai-pulse-card" aria-label="Global stress index metrics">
      <div className="ai-pulse-header">
        <div
          style={{
            width: 7,
            height: 7,
            borderRadius: '50%',
            background: '#3b82f6',
            animation: 'pulse-dot 1.8s ease-in-out infinite',
          }}
          aria-hidden="true"
        />
        <span className="ai-pulse-title">Global Stress Index</span>
        <span className="ai-badge">AI</span>
      </div>

      <div className="ai-pulse-body">
        {/* India Focus Metric */}
        <div>
          <div className="pulse-item-label">
            <span>India Focus</span>
            <span className="pulse-value" style={{ color: '#22c55e' }}>
              {indiaFocus}%
            </span>
          </div>
          <div className="pulse-bar-bg">
            <div
              className="pulse-bar-fill"
              style={{
                width: `${indiaFocus}%`,
                background: '#22c55e',
              }}
              role="progressbar"
              aria-valuenow={indiaFocus}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
        </div>

        {/* Average Relevance Metric */}
        <div>
          <div className="pulse-item-label">
            <span>Avg Relevance</span>
            <span className="pulse-value" style={{ color: '#f59e0b' }}>
              {avgRelevance}%
            </span>
          </div>
          <div className="pulse-bar-bg">
            <div
              className="pulse-bar-fill"
              style={{
                width: `${avgRelevance}%`,
                background: '#f59e0b',
              }}
              role="progressbar"
              aria-valuenow={avgRelevance}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
        </div>

        {/* AI Analyzed Metric */}
        <div>
          <div className="pulse-item-label">
            <span>AI Analyzed</span>
            <span className="pulse-value" style={{ color: '#3b82f6' }}>
              {aiSummarized}%
            </span>
          </div>
          <div className="pulse-bar-bg">
            <div
              className="pulse-bar-fill"
              style={{
                width: `${aiSummarized}%`,
                background: '#3b82f6',
              }}
              role="progressbar"
              aria-valuenow={aiSummarized}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
        </div>

        <p style={{
          fontSize: '11px',
          color: 'var(--muted)',
          lineHeight: 1.6,
          marginTop: 4,
        }}>
          Real-time analysis of {stories.length} stories for India-focused
          geopolitical intelligence.
        </p>
      </div>
    </aside>
  );
};

/**
 * Trending Panel - Top trending news stories
 */
export const TrendingPanel: React.FC<SidebarProps> = ({ stories = [] }) => {
  if (!stories || stories.length === 0) {
    return (
      <aside className="trending-card" aria-label="Trending stories">
        <div className="trending-header">
          <span className="trending-title">Trending Now</span>
          <span
            style={{
              fontSize: '11px',
              color: 'var(--muted)',
              fontFamily: "var(--font-mono)",
            }}
          >
            Loading...
          </span>
        </div>
      </aside>
    );
  }

  return (
    <aside className="trending-card" aria-label="Top 5 trending stories">
      <div className="trending-header">
        <span className="trending-title">Trending Now</span>
        <span
          style={{
            fontSize: '11px',
            color: 'var(--muted)',
            fontFamily: "var(--font-mono)",
          }}
        >
          Last 2h
        </span>
      </div>

      <ol className="trending-list">
        {stories.slice(0, 5).map((story, index) => (
          <li key={story.id} className="trending-item">
            <span className="trending-num">{String(index + 1).padStart(2, '0')}</span>
            <div className="trending-text">
              <a
                href={story.link}
                target="_blank"
                rel="noopener noreferrer"
                className="trending-headline"
              >
                {story.title}
              </a>
              <div
                style={{
                  display: 'flex',
                  gap: '8px',
                  alignItems: 'center',
                  marginTop: '5px',
                }}
              >
                <span
                  style={{
                    fontSize: '9px',
                    padding: '1px 6px',
                    borderRadius: '3px',
                    backgroundColor: 'rgba(255,255,255,0.08)',
                    color: '#94a3b8',
                    textTransform: 'uppercase',
                  }}
                >
                  {story.category?.toUpperCase()}
                </span>
                {story.indiaRelevance && story.indiaRelevance > 50 && (
                  <span
                    style={{
                      fontSize: '9px',
                      padding: '1px 6px',
                      borderRadius: '3px',
                      background: 'rgba(34,197,94,0.15)',
                      color: '#22c55e',
                      textTransform: 'uppercase',
                    }}
                  >
                    India {story.indiaRelevance}%
                  </span>
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </aside>
  );
};

/**
 * Newsletter Signup Card
 */
export const Newsletter: React.FC = () => {
  const [email, setEmail] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Handle newsletter signup
      console.log('Newsletter signup:', email);
      setEmail('');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="newsletter-card">
      <div className="newsletter-label">Daily Briefing</div>
      <h3 className="newsletter-headline">Stay Ahead of the Story</h3>
      <p className="newsletter-sub">
        AI-curated intelligence briefing every morning. No noise — only what matters.
      </p>

      <form className="newsletter-form" onSubmit={handleSubmit}>
        <input
          className="newsletter-input"
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          aria-label="Email address for newsletter"
          disabled={isSubmitting}
        />
        <button
          className="newsletter-submit"
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
        >
          {isSubmitting ? 'Subscribing...' : 'Subscribe'}
        </button>
      </form>
    </section>
  );
};

export default { AIPulse, TrendingPanel, Newsletter };
