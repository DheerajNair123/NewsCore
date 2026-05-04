/**
 * NewsCore - Navigation Bar Component
 *
 * Enterprise-grade navbar with proper TypeScript typing and composition.
 * Handles navigation, search, and subscription buttons.
 */

'use client';

import React, { useState } from 'react';
import type { NewsCategory } from '@/types';
import { categories } from '@/config/app.config';

interface NavbarProps {
  activeCategory: number;
  onCategoryChange: (index: number) => void;
}

/**
 * Navigation Bar - Main header component
 * Features: Logo, category navigation, search, subscription CTA
 */
export const Navbar: React.FC<NavbarProps> = ({
  activeCategory,
  onCategoryChange,
}) => {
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
        {categories.map((category, index) => (
          <button
            key={index}
            className={`nav-link ${activeCategory === index ? 'active' : ''}`}
            onClick={() => onCategoryChange(index)}
            aria-current={activeCategory === index ? 'page' : undefined}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="navbar-right">
        <button
          className="search-btn"
          aria-label="Search news"
          title="Search news articles"
        >
          <svg
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          Search
        </button>

        <button
          className="sub-btn"
          onClick={() => {
            /* Handle subscription */
          }}
          aria-label="Subscribe to newsletter"
        >
          Subscribe
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
