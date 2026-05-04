/**
 * NewsCore - Category Navigation Component
 *
 * Horizontal category tabs for filtering news by topic.
 */

'use client';

import React from 'react';
import type { NewsCategory } from '@/types';
import { categories } from '@/config/app.config';

interface CategoryNavProps {
  activeCategory: number;
  onCategoryChange: (index: number) => void;
}

/**
 * Category Navigation - Horizontal tabs for news filtering
 */
export const CategoryNav: React.FC<CategoryNavProps> = ({
  activeCategory,
  onCategoryChange,
}) => {
  return (
    <nav className="category-bar" aria-label="News categories">
      {categories.map((category, index) => (
        <button
          key={index}
          className={`cat-tab ${activeCategory === index ? 'active' : ''}`}
          onClick={() => onCategoryChange(index)}
          aria-current={activeCategory === index ? 'page' : undefined}
          aria-label={`${category} news`}
        >
          {category}
        </button>
      ))}
    </nav>
  );
};

export default CategoryNav;
