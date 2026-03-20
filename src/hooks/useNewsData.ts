'use client';

import { useEffect, useState } from 'react';
import { NewsItem } from '@/lib/rss';

interface NewsState {
  featured: NewsItem | null;
  grid: NewsItem[];
  trending: NewsItem[];
  loading: boolean;
  error: string | null;
}

export function useNewsData() {
  const [state, setState] = useState<NewsState>({
    featured: null,
    grid: [],
    trending: [],
    loading: true,
    error: null
  });

  useEffect(() => {
    fetchAndProcessNews();
  }, []);

  async function fetchAndProcessNews() {
    try {
      // Fetch news from API
      const newsResponse = await fetch('/api/news');
      if (!newsResponse.ok) throw new Error('Failed to fetch news');

      const { news } = await newsResponse.json();

      if (!Array.isArray(news) || news.length === 0) {
        setState(prev => ({
          ...prev,
          error: 'No news available',
          loading: false
        }));
        return;
      }

      // Process news through summarization endpoint
      const summarizeResponse = await fetch('/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: news })
      });

      let processedNews = news;
      if (summarizeResponse.ok) {
        const { items } = await summarizeResponse.json();
        processedNews = items;
      }

      // Sort by relevance score (India-focused)
      const sorted = [...processedNews].sort((a, b) => {
        const scoreA = a.indiaRelevance ?? 0;
        const scoreB = b.indiaRelevance ?? 0;
        return scoreB - scoreA;
      });

      // Set featured story as the most relevant
      const featured = sorted[0] || null;
      const grid = sorted.slice(1, 5);
      const trending = sorted.slice(0, 5);

      setState({
        featured,
        grid,
        trending,
        loading: false,
        error: null
      });
    } catch (err) {
      console.error('Error fetching news:', err);
      setState(prev => ({
        ...prev,
        error: err instanceof Error ? err.message : 'Unknown error',
        loading: false
      }));
    }
  }

  return state;
}
