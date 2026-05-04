/**
 * NewsCore - Grid Card Component
 *
 * Small news card displayed in grid layout. Compact version of FeaturedCard
 * with image, headline, summary, and metadata.
 */

'use client';

import React from 'react';
import Image from 'next/image';
import type { NewsStory } from '@/types';
import { getColorByTag } from '@/config/design-tokens';

interface GridCardProps {
  story: NewsStory;
  onClick?: () => void;
}

/**
 * Grid Card - Compact news story display
 * Used in grid layouts for browsing multiple stories
 */
export const GridCard: React.FC<GridCardProps> = ({ story, onClick }) => {
  if (!story) return null;

  const tagStyle = getColorByTag(story.category?.toUpperCase() || 'GLOBAL');

  return (
    <article className="grid-card">
      <a
        href={story.link}
        target="_blank"
        rel="noopener noreferrer"
        className="grid-link"
        onClick={onClick}
      >
        {story.imageUrl && (
          <div className="grid-card-img">
            <Image
              src={story.imageUrl}
              alt={story.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 33vw"
            />
          </div>
        )}

        <div className="grid-card-body">
          <div
            className="card-tag"
            style={{
              background: tagStyle.bg,
              color: tagStyle.color,
              marginBottom: '10px',
            }}
          >
            {story.isAISummarized ? '🤖 AI' : story.category?.toUpperCase() || 'NEWS'}
          </div>

          <h3 className="grid-card-title">{story.title}</h3>

          <p className="grid-card-summary">
            {story.summary || 'Click to read more'}
          </p>

          <dl className="grid-card-meta">
            <dt className="sr-only">Source</dt>
            <dd>{story.source?.name || 'Unknown'}</dd>

            <dt className="sr-only">Meta separator</dt>
            <dd style={{ color: 'var(--border-strong)' }}>·</dd>

            {story.indiaRelevance !== undefined && (
              <>
                <dt className="sr-only">India relevance</dt>
                <dd
                  style={{
                    color: story.indiaRelevance > 60 ? '#22c55e' : '#f59e0b',
                  }}
                >
                  India: {story.indiaRelevance}%
                </dd>
              </>
            )}
          </dl>
        </div>
      </a>
    </article>
  );
};

export default GridCard;
