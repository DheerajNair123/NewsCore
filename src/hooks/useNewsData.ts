'use client';

import { useEffect, useState } from 'react';
import { NewsItem } from '@/lib/rss';

interface NewsState {
  featured: NewsItem | null;
  grid: NewsItem[];
  trending: NewsItem[];
  allNews: NewsItem[];
  loading: boolean;
  error: string | null;
}

export function useNewsData(category: string = 'All') {
  const [state, setState] = useState<NewsState>({
    featured: null,
    grid: [],
    trending: [],
    allNews: [],
    loading: true,
    error: null
  });

  useEffect(() => {
    fetchAndProcessNews();
  }, []);

  useEffect(() => {
    // Filter news based on category
    filterNewsByCategory(category);
  }, [category, state.allNews]);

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

      setState(prev => ({
        ...prev,
        allNews: sorted,
        loading: false,
        error: null
      }));

      // Apply initial category filter
      filterNewsByCategory('All', sorted);
    } catch (err) {
      console.error('Error fetching news:', err);
      setState(prev => ({
        ...prev,
        error: err instanceof Error ? err.message : 'Unknown error',
        loading: false
      }));
    }
  }

  function filterNewsByCategory(selectedCategory: string, newsItems?: NewsItem[]) {
    const items = newsItems || state.allNews;

    let filtered = items;
    if (selectedCategory !== 'All') {
      filtered = items.filter(
        item => item.category?.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    const featured = filtered[0] || null;
    const grid = filtered.slice(1, 5);
    const trending = filtered.slice(0, 5);

    setState(prev => ({
      ...prev,
      featured,
      grid,
      trending
    }));
  }

  return state;
}
