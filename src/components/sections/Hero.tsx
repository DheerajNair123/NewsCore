/**
 * NewsCore - Hero Section Component
 *
 * Large focus area showcasing the most important breaking news story.
 * Includes background image, breaking badge, and call-to-action.
 */

'use client';

import React from 'react';
import Image from 'next/image';

/**
 * Hero Section - Featured breaking news story
 * Shows high-impact story with full-width image and overlay
 */
export const Hero: React.FC = () => {
  return (
    <section className="hero" aria-label="Featured breaking news">
      <div className="hero-image-wrap">
        <Image
          src="https://images.unsplash.com/photo-1446776877081-d282a0f896e2"
          alt="Earth from space - Breaking news hero image"
          fill
          priority
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
        />
      </div>

      <div className="hero-overlay" />

      <div className="hero-content">
        <div className="hero-tag">
          <svg
            width="8"
            height="8"
            viewBox="0 0 8 8"
            aria-hidden="true"
          >
            <circle cx="4" cy="4" r="4" fill="white" />
          </svg>
          BREAKING
        </div>

        <h1 className="hero-title">
          Geopolitical Fault Lines Shift as Multiple Conflicts Escalate
        </h1>

        <p className="hero-summary">
          AI-curated briefing: Simultaneous flashpoints across three continents are
          straining global supply chains and diplomatic channels. Here's what it means
          for India.
        </p>

        <div className="hero-meta">
          <span>NewsCore Intelligence</span>
          <div className="meta-dot" aria-hidden="true" />
          <span>4 min ago</span>
          <div className="meta-dot" aria-hidden="true" />
          <span>6 min read</span>
        </div>

        <a
          href="#"
          className="hero-cta"
          onClick={(e) => {
            e.preventDefault();
            // Handle navigation to full article
          }}
          aria-label="Read full briefing about geopolitical situation"
        >
          Read Full Briefing
          <svg
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </section>
  );
};

export default Hero;
