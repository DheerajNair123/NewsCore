'use client';

import { AISummary } from '@/lib/rss';

interface NewsSummaryProps {
  summary: AISummary | undefined;
  isLoading?: boolean;
}

export default function NewsSummary({ summary, isLoading = false }: NewsSummaryProps) {
  if (!summary && !isLoading) return null;

  return (
    <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-zinc-700">
      {/* What Happened */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-blue-500" />
          <h4 className="text-xs font-semibold text-blue-400 uppercase tracking-wider">
            What Happened
          </h4>
        </div>
        {isLoading ? (
          <div className="h-12 bg-zinc-800 rounded animate-pulse" />
        ) : (
          <p className="text-sm text-zinc-300 leading-relaxed">{summary?.whatHappened}</p>
        )}
      </div>

      {/* Why It Matters */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-purple-500" />
          <h4 className="text-xs font-semibold text-purple-400 uppercase tracking-wider">
            Why It Matters
          </h4>
        </div>
        {isLoading ? (
          <div className="h-12 bg-zinc-800 rounded animate-pulse" />
        ) : (
          <p className="text-sm text-zinc-300 leading-relaxed">{summary?.whyItMatters}</p>
        )}
      </div>

      {/* What Happens Next */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-orange-500" />
          <h4 className="text-xs font-semibold text-orange-400 uppercase tracking-wider">
            What Happens Next
          </h4>
        </div>
        {isLoading ? (
          <div className="h-12 bg-zinc-800 rounded animate-pulse" />
        ) : (
          <p className="text-sm text-zinc-300 leading-relaxed">{summary?.whatHappensNext}</p>
        )}
      </div>
    </div>
  );
}
