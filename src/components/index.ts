/**
 * NewsCore - Component Barrel Exports
 *
 * Central export point for all components. Makes imports clean and maintainable.
 * Follows the barrel pattern for better organization.
 */

// Layout Components
export { Navbar } from './layout/Navbar';
export { Ticker } from './layout/Ticker';
export { Footer } from './layout/Footer';
export { CategoryNav } from './layout/CategoryNav';

// Section Components
export { Hero } from './sections/Hero';
export { AIPulse, TrendingPanel, Newsletter } from './sections/Sidebar';

// Card Components
export { FeaturedCard } from './cards/FeaturedCard';
export { GridCard } from './cards/GridCard';

// UI Components
export { default as Button } from './ui/button';
