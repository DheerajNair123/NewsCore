import { NextRequest, NextResponse } from 'next/server';
import { summarizeNews, summarizeNewsBatch } from '@/lib/summarizer';
import {
  calculateIndiaRelevance,
  generateIndiaContext
} from '@/lib/indiaContext';
import { NewsItem } from '@/lib/rss';

export const maxDuration = 60; // Allow up to 60 seconds for processing

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { items, mode = 'batch' } = body;

    // Validate input
    if (!Array.isArray(items)) {
      return NextResponse.json(
        { error: 'Expected items array' },
        { status: 400 }
      );
    }

    if (items.length === 0) {
      return NextResponse.json(
        { error: 'Items array cannot be empty' },
        { status: 400 }
      );
    }

    // Process items based on mode
    const processedItems: NewsItem[] = [];

    for (const item of items) {
      try {
        // Calculate India relevance
        const indiaRelevance = calculateIndiaRelevance(item.title, item.summary);
        const indiaContext = generateIndiaContext(
          item.title,
          item.summary,
          indiaRelevance
        );

        let aiSummary = null;
        let isAISummarized = false;

        // Get AI summary if API is configured
        if (process.env.ANTHROPIC_API_KEY) {
          aiSummary = await summarizeNews(item);
          isAISummarized = !!aiSummary;
        }

        processedItems.push({
          ...item,
          indiaRelevance,
          indiaContext,
          aiSummary: aiSummary || undefined,
          isAISummarized
        });
      } catch (error) {
        console.error(`Error processing item: ${item.title}`, error);
        // Include item even if summarization fails
        processedItems.push({
          ...item,
          indiaRelevance: calculateIndiaRelevance(item.title, item.summary),
          indiaContext: generateIndiaContext(
            item.title,
            item.summary,
            calculateIndiaRelevance(item.title, item.summary)
          ),
          isAISummarized: false
        });
      }
    }

    return NextResponse.json({
      items: processedItems,
      processedCount: processedItems.length,
      aiSummarizedCount: processedItems.filter(i => i.isAISummarized).length
    });
  } catch (error) {
    console.error('Summarization API error:', error);
    return NextResponse.json(
      { error: 'Failed to process items' },
      { status: 500 }
    );
  }
}
