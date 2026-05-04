/**
 * NewsCore - Ticker Component
 *
 * Real-time market ticker showing live financial indicators.
 * Displays stock indices, currency pairs, commodities, etc.
 */

'use client';

import React, { useState, useEffect } from 'react';
import type { TickerItem } from '@/types';
import { appConfig } from '@/config/app.config';

/**
 * Market Ticker - Scrolling market data display
 * Shows financial indicators like NIFTY 50, USD/INR, etc.
 */
export const Ticker: React.FC = () => {
  const [items, setItems] = useState<TickerItem[]>([
    { label: 'NIFTY 50', value: '24,312 ▲ 0.4%' },
    { label: 'USD/INR', value: '83.62 ▼ 0.1%' },
    { label: 'BRENT', value: '$97.40 ▲ 1.8%' },
    { label: 'GOLD', value: '$2,348 ▲ 0.6%' },
    { label: 'S&P 500', value: '5,218 ▼ 0.3%' },
  ]);

  useEffect(() => {
    const fetchTicker = async () => {
      try {
        const response = await fetch(appConfig.api.tickerEndpoint, {
          cache: 'force-cache',
          next: { revalidate: 3600 },
        });

        if (!response.ok) return;

        const data = await response.json();
        if (data.ticker && Array.isArray(data.ticker)) {
          setItems(data.ticker);
        }
      } catch (error) {
        console.error('Failed to fetch ticker data:', error);
      }
    };

    fetchTicker();
  }, []);

  // Duplicate items for seamless scrolling
  const doubledItems = [...items, ...items];

  return (
    <div className="ticker">
      <div className="ticker-label">MARKETS</div>
      <div className="ticker-track">
        <div className="ticker-inner">
          {doubledItems.map((item, index) => {
            const isUp = item.trend === 'up' || item.value.includes('▲');
            const isDown = item.trend === 'down' || item.value.includes('▼');
            const valueColor = isUp ? '#22c55e' : isDown ? '#ef4444' : 'var(--text)';

            return (
              <div key={index} className="ticker-item">
                <span style={{ color: 'var(--muted)' }}>{item.label}</span>
                <span style={{ color: valueColor }}>{item.value}</span>
                <span className="ticker-sep">·</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Ticker;
