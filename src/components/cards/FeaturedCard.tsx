/**
 * NewsCore - Featured Card Component
 *
 * Displays the primary featured news story with image, headline, summary,
 * AI analysis, and metadata in a two-column layout.
 */

'use client';

import React from 'react';
import Image from 'next/image';
import type { NewsStory } from '@/types';
import { getColorByTag } from '@/config/design-tokens';

interface FeaturedCardProps {
  story?: NewsStory;
  isLoading?: boolean;
}

/**
 * Featured Card - Primary story display
 * Two-column layout with image and content
 */
export const FeaturedCard: React.FC<FeaturedCardProps> = ({
  story,
  isLoading = false,
}) => {
  if (isLoading || !story) {
    return (
      <article className="featured-card skeleton" aria-busy={isLoading}>
        <div className="featured-body" style={{ padding: '36px' }}>
          <p className="featured-summary">Loading featured story...</p>
        </div>
      </article>
    );
  }

  const tagStyle = getColorByTag(story.category?.toUpperCase() || 'GLOBAL');

  return (
    <article className="featured-card">
      <a
        href={story.link}
        target="_blank"
        rel="noopener noreferrer"
        className="featured-link"
        aria-label={`Read more: ${story.title}`}
      >
        {story.imageUrl && (
          <div className="featured-img">
            <Image
              src={story.imageUrl}
              alt={story.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            <div
              className="featured-img-overlay"
              aria-hidden="true"
            />
          </div>
        )}

        <div className="featured-body">
          <div>
            <div
              className="card-tag"
              style={{
                background: tagStyle.bg,
                color: tagStyle.color,
              }}
            >
              {story.isAISummarized ? '🤖 AI-ANALYZED' : story.category?.toUpperCase() || 'NEWS'}
            </div>

            <h2 className="featured-title">{story.title}</h2>

            <p className="featured-summary">
              {story.summary || 'No summary available'}
            </p>

            {story.aiSummary && (
              <div className="featured-ai-insight">
                <strong>What it means for India:</strong>{' '}
                {story.aiSummary.whyItMatters}
              </div>
            )}
          </div>

          <dl className="card-meta">
            <dt className="sr-only">Source</dt>
            <dd>{story.source?.name || 'Unknown Source'}</dd>

            <dt className="sr-only">Published date</dt>
            <dd>{new Date(story.publishedAt).toLocaleDateString()}</dd>

            {story.indiaRelevance !== undefined && (
              <>
                <dt className="sr-only">India relevance score</dt>
                <dd
                  style={{
                    color:
                      story.indiaRelevance > 60
                        ? '#22c55e'
                        : '#f59e0b',
                  }}
                >
                  India Relevance: {story.indiaRelevance}%
                </dd>
              </>
            )}
          </dl>
        </div>
      </a>
    </article>
  );
};

export default FeaturedCard;
