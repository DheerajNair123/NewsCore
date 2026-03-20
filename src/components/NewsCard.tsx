import { NewsItem } from '@/lib/rss';
import { formatDistanceToNow } from 'date-fns';
import NewsSummary from './NewsSummary';
import IndiaRelevance from './IndiaRelevance';

export default function NewsCard({ item }: { item: NewsItem }) {
  const timeAgo = formatDistanceToNow(new Date(item.publishedAt), {
    addSuffix: true,
  });

  return (
    <a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group block bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-600 transition"
    >
      {item.imageUrl && (
        <div className="aspect-video overflow-hidden">
          <img
            src={item.imageUrl}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-105 transition"
          />
        </div>
      )}

      <div className="p-4">
        {/* Source + Time + India Relevance */}
        <div className="flex items-center gap-2 text-xs mb-2 flex-wrap">
          <span className="text-blue-400 bg-blue-400/10 px-2 py-0.5 rounded-full">
            {item.source}
          </span>
          <span className="text-zinc-500">{timeAgo}</span>
          {item.indiaRelevance !== undefined && (
            <div className="ml-auto">
              <IndiaRelevance
                score={item.indiaRelevance}
                context={item.indiaContext}
              />
            </div>
          )}
        </div>

        {/* Title */}
        <h2 className="text-sm font-semibold text-white leading-snug line-clamp-3">
          {item.title}
        </h2>

        {/* Summary */}
        {item.summary && (
          <p className="mt-2 text-xs text-zinc-400 line-clamp-2">
            {item.summary}
          </p>
        )}

        {/* AI Summary if available */}
        {item.aiSummary && (
          <NewsSummary summary={item.aiSummary} />
        )}

        {/* AI Badge */}
        {item.isAISummarized && (
          <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 bg-cyan-400/10 px-2 py-1 rounded">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            AI-Summarized
          </div>
        )}
      </div>
    </a>
  );
}
