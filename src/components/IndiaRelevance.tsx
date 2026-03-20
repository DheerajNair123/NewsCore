'use client';

import { useState } from 'react';
import { getRelevanceColor, getRelevanceLabel } from '@/lib/indiaContext';

interface IndiaRelevanceProps {
  score: number;
  context?: string;
}

export default function IndiaRelevance({ score, context }: IndiaRelevanceProps) {
  const [showTooltip, setShowTooltip] = useState(false);
  const color = getRelevanceColor(score);
  const label = getRelevanceLabel(score);

  return (
    <div className="relative inline-block group">
      <button
        onClick={() => setShowTooltip(!showTooltip)}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold transition-all hover:opacity-90"
        style={{
          backgroundColor: color.bg,
          color: color.text,
          border: `1px solid ${color.text}40`
        }}
      >
        <span className="text-[10px] tracking-wider">{score}%</span>
        <span className="hidden sm:inline text-[10px]">INDIA</span>
      </button>

      {/* Tooltip */}
      {showTooltip && context && (
        <div
          className="absolute bottom-full left-0 mb-2 px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-lg text-xs text-zinc-300 whitespace-nowrap z-50 pointer-events-none"
          style={{
            boxShadow: '0 4px 12px rgba(0,0,0,0.5)'
          }}
        >
          {context}
          <div
            className="absolute top-full left-2 w-2 h-2 bg-zinc-900 border-r border-b border-zinc-700 transform rotate-45"
            style={{ marginTop: '-1px' }}
          />
        </div>
      )}

      {/* Label on hover (xs screens) */}
      <span className="absolute top-full mt-1 left-0 opacity-0 group-hover:opacity-100 transition-opacity text-xs text-zinc-400 whitespace-nowrap pointer-events-none">
        {label}
      </span>
    </div>
  );
}
