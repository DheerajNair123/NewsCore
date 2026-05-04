/**
 * NewsCore - Design Tokens
 *
 * Central design system with colors, spacing, typography, and animation tokens.
 * Used throughout the application for consistency and maintainability.
 */

/**
 * Color palette - all semantic colors used in the application
 */
export const colors = {
  // Base colors
  background: '#080a0d',
  surface: '#0f1217',
  surface2: '#161b22',

  // Text colors
  text: '#f0f2f5',
  textMuted: '#6b7585',
  textSecondary: 'rgba(240,242,245,0.7)',
  textTertiary: 'rgba(240,242,245,0.55)',

  // Borders
  border: 'rgba(255,255,255,0.07)',
  borderStrong: 'rgba(255,255,255,0.12)',

  // Semantic colors
  accent: '#ef4444', // Red
  success: '#22c55e', // Green
  warning: '#f59e0b', // Amber
  info: '#60a5fa', // Blue
  error: '#ef4444', // Red

  // Tag colors
  tagBreaking: 'rgba(239,68,68,0.15)',
  tagWar: 'rgba(239,68,68,0.15)',
  tagEconomy: 'rgba(245,158,11,0.15)',
  tagIndia: 'rgba(34,197,94,0.15)',
  tagGlobal: 'rgba(59,130,246,0.15)',

  // Interactive states
  hover: 'rgba(255,255,255,0.02)',
  focus: 'rgba(255,255,255,0.05)',
  disabled: 'rgba(255,255,255,0.03)',

  // Gradients
  gradientOverlay: (opacity: number) =>
    `linear-gradient(105deg, rgba(8,10,13,${opacity}) 0%, rgba(8,10,13,${opacity * 0.85}) 40%, rgba(8,10,13,${opacity * 0.4}) 70%, rgba(8,10,13,${opacity * 0.2}) 100%)`,
} as const;

/**
 * Typography system - fonts and sizes
 */
export const typography = {
  fonts: {
    display: "'Playfair Display', Georgia, serif",
    body: "'DM Sans', sans-serif",
    mono: "'DM Mono', monospace",
  },

  sizes: {
    // Display/Hero text
    display: {
      xl: '54px',
      lg: '42px',
      md: '32px',
      sm: '26px',
    },

    // Heading text
    heading: {
      h1: '26px',
      h2: '22px',
      h3: '17px',
      h4: '14px',
    },

    // Body text
    body: {
      large: '16px',
      base: '14px',
      sm: '13px',
      xs: '12px',
    },

    // Small/caption text
    caption: {
      md: '11px',
      sm: '10px',
      xs: '9px',
    },
  },

  weights: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
    black: 900,
  },

  lineHeights: {
    tight: 1.1,
    normal: 1.2,
    relaxed: 1.45,
    loose: 1.6,
    veryLoose: 1.65,
  },

  letterSpacing: {
    tight: '-1px',
    normal: '0px',
    wide: '0.2px',
    wider: '0.3px',
    widest: '1.5px',
    spaced: '2px',
  },
} as const;

/**
 * Spacing system - margins, padding, gaps
 */
export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '20px',
  '2xl': '24px',
  '3xl': '28px',
  '4xl': '32px',
  '5xl': '36px',
  '6xl': '40px',
  '7xl': '48px',
  '8xl': '60px',
} as const;

/**
 * Border radius system
 */
export const borderRadius = {
  none: '0px',
  sm: '3px',
  md: '8px',
  lg: '14px',
  xl: '16px',
  full: '9999px',
} as const;

/**
 * Shadow system
 */
export const shadows = {
  none: 'none',
  sm: '0 1px 2px rgba(0,0,0,0.05)',
  md: '0 4px 6px rgba(0,0,0,0.1)',
  lg: '0 10px 15px rgba(0,0,0,0.1)',
  xl: '0 20px 25px rgba(0,0,0,0.1)',
} as const;

/**
 * Animation/Transition tokens
 */
export const animations = {
  durations: {
    fast: '0.15s',
    normal: '0.2s',
    slow: '0.25s',
    slower: '0.5s',
  },

  timings: {
    ease: 'ease',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
    linear: 'linear',
  },

  keyframes: {
    pulseDot: {
      '0%, 100%': { opacity: '1', transform: 'scale(1)' },
      '50%': { opacity: '0.4', transform: 'scale(0.85)' },
    },
    tickerScroll: {
      '0%': { transform: 'translateX(0)' },
      '100%': { transform: 'translateX(-50%)' },
    },
    fadeUp: {
      from: { opacity: '0', transform: 'translateY(16px)' },
      to: { opacity: '1', transform: 'translateY(0)' },
    },
    shimmer: {
      '0%': { backgroundPosition: '-200% 0' },
      '100%': { backgroundPosition: '200% 0' },
    },
  },
} as const;

/**
 * Breakpoints for responsive design
 */
export const breakpoints = {
  mobile: '640px',
  tablet: '760px',
  desktop: '1100px',
  wide: '1380px',
} as const;

/**
 * Z-index scale for proper component layering
 */
export const zIndex = {
  base: 0,
  dropdown: 10,
  sticky: 20,
  fixed: 30,
  backdrop: 40,
  modal: 50,
  notification: 60,
  tooltip: 70,
} as const;

/**
 * Layout system - common layout values
 */
export const layout = {
  container: {
    maxWidth: '1380px',
    padding: '40px',
    paddingMobile: '20px',
  },

  header: {
    height: '64px',
    heightMobile: '56px',
  },

  ticker: {
    height: '36px',
  },

  hero: {
    minHeight: '520px',
    heightPercent: '70vh',
  },

  grid: {
    gap: '20px',
    columns: 2,
    columnsMobile: 1,
  },

  sidebar: {
    width: '340px',
  },
} as const;

/**
 * Utility functions for design token usage
 */
export const getColorByTag = (tag: string): { bg: string; color: string } => {
  const tagMap: Record<string, { bg: string; color: string }> = {
    BREAKING: { bg: colors.tagBreaking, color: colors.accent },
    WAR: { bg: colors.tagWar, color: colors.accent },
    ECONOMY: { bg: colors.tagEconomy, color: colors.warning },
    INDIA: { bg: colors.tagIndia, color: colors.success },
    GLOBAL: { bg: colors.tagGlobal, color: colors.info },
  };
  return tagMap[tag] || { bg: 'rgba(255,255,255,0.08)', color: '#94a3b8' };
};

export const getRelevanceColor = (relevance: number): string => {
  if (relevance > 60) return colors.success;
  if (relevance > 40) return colors.warning;
  return colors.textMuted;
};
