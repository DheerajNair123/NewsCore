# NewsCore - Component Development Guide

## Overview

This guide provides standards and best practices for developing components in NewsCore. All components must follow these patterns for consistency, maintainability, and type safety.

## Component Structure Template

### Functional Component Structure

```tsx
/**
 * ComponentName - Brief description of what this component does
 *
 * Enterprise documentation header with:
 * - Component purpose and responsibility
 * - Props explanation
 * - Usage examples
 * - Performance considerations (if applicable)
 */

'use client'; // or 'use server' for server components

import React from 'react';
import type { ComponentNameProps } from '@/types';
import { someUtility } from '@/lib/utils';

// ============================================
// Type Definitions
// ============================================

interface ComponentNameProps {
  /** Required prop description */
  requiredProp: string;
  /** Optional prop with default */
  optionalProp?: boolean;
  /** Callback function description */
  onAction?: (id: string) => void;
}

// ============================================
// Component Implementation
// ============================================

/**
 * ComponentName - Functional component with full TypeScript support
 *
 * @param props - Component props
 * @returns Rendered component
 *
 * @example
 * ```tsx
 * <ComponentName requiredProp="value" onAction={handleAction} />
 * ```
 */
export const ComponentName: React.FC<ComponentNameProps> = ({
  requiredProp,
  optionalProp = false,
  onAction,
}) => {
  // State management
  const [state, setState] = React.useState(false);

  // Handlers
  const handleClick = React.useCallback(() => {
    onAction?.(requiredProp);
  }, [requiredProp, onAction]);

  // Effects
  React.useEffect(() => {
    // Setup/cleanup logic
  }, []);

  // Render
  return (
    <div className="component-name">
      {/* Component content */}
    </div>
  );
};

export default ComponentName;
```

## Component Categories

### 1. Layout Components

Layout components define the overall page structure.

**Location**: `src/components/layout/`

**Characteristics**:
- Manage major page sections
- Handle navigation logic
- Compose multiple sub-components
- Rarely change content

**Example**:
```tsx
// Navbar.tsx
export const Navbar: React.FC<NavbarProps> = ({ activeCategory, onCategoryChange }) => {
  return (
    <nav className="navbar">
      {/* Navbar structure */}
    </nav>
  );
};
```

### 2. Section Components

Section components represent major sections of a page.

**Location**: `src/components/sections/`

**Characteristics**:
- Contain related content and functionality
- Can include multiple smaller components
- Handle section-specific state
- May have forms or complex interactions

**Example**:
```tsx
// Hero.tsx
export const Hero: React.FC = () => {
  return (
    <section className="hero">
      {/* Hero content */}
    </section>
  );
};
```

### 3. Card Components

Card components display content in a contained, reusable pattern.

**Location**: `src/components/cards/`

**Characteristics**:
- Display individual items (news, products, etc.)
- Follow card design patterns
- Have consistent structure
- Support various content types

**Example**:
```tsx
// FeaturedCard.tsx
export const FeaturedCard: React.FC<FeaturedCardProps> = ({ story, isLoading }) => {
  return (
    <article className="featured-card">
      {/* Card content */}
    </article>
  );
};
```

### 4. UI Components

UI components are primitive, reusable elements.

**Location**: `src/components/ui/`

**Characteristics**:
- Single responsibility
- No business logic
- Highly reusable
- Support various props for customization

**Example**:
```tsx
// Button.tsx
export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  ...props 
}) => {
  return (
    <button className={`btn btn-${variant}`} {...props}>
      {children}
    </button>
  );
};
```

## Naming Conventions

### Component Names
- **PascalCase** for component files: `MyComponent.tsx`
- **Descriptive names**: `FeaturedCard` not `Card`, `NewsNavbar` not `Nav`
- **Avoid generic names**: Don't use `Container`, `Wrapper`, `Layout` alone

### Props Interfaces
```tsx
// Pattern: ComponentName + Props
interface FeaturedCardProps {
  story: NewsStory;
  isLoading?: boolean;
}

// For wrapper/layout components
interface SidebarLayoutProps {
  children: React.ReactNode;
  className?: string;
}
```

### Classes & IDs
```css
/** Component scope */
.component-name { }
.component-name__element { }
.component-name--modifier { }

/** Avoid: too generic or shadowing */
.container {} /* Too generic */
.content {} /* Too generic */
```

## Type Safety Rules

### 1. No `any` Type
```tsx
// ❌ Don't do this
const handleData = (data: any) => { }

// ✅ Do this
interface DataType {
  id: string;
  value: number;
}
const handleData = (data: DataType) => { }
```

### 2. Explicit Return Types
```tsx
// ❌ Avoid implicit return types
export const MyComponent = ({ prop }) => {
  return <div>{prop}</div>;
}

// ✅ Explicit return type
export const MyComponent: React.FC<MyComponentProps> = ({ prop }) => {
  return <div>{prop}</div>;
}
```

### 3. Define Props Interface
```tsx
// ❌ Inline props
export const Card: React.FC<{ title: string; active?: boolean }> = ({ title, active }) => {}

// ✅ Separate interface
interface CardProps {
  title: string;
  active?: boolean;
}
export const Card: React.FC<CardProps> = ({ title, active }) => {}
```

## Component Best Practices

### 1. Component Composition
```tsx
// ✅ Good: Composed from smaller components
export const NewsSection: React.FC = () => {
  return (
    <div>
      <FeaturedCard story={featured} />
      <GridCards stories={grid} />
    </div>
  );
};
```

### 2. Prop Drilling Prevention
```tsx
// ✅ Use context when prop drilling gets deep
export const NewsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activeCategory, setActiveCategory] = useState(0);
  
  return (
    <NewsContext.Provider value={{ activeCategory, setActiveCategory }}>
      {children}
    </NewsContext.Provider>
  );
};
```

### 3. Callbacks & Memoization
```tsx
// ✅ Use useCallback for event handlers
export const SearchButton: React.FC<SearchProps> = ({ onSearch }) => {
  const handleClick = useCallback(() => {
    onSearch('query');
  }, [onSearch]);

  return <button onClick={handleClick}>Search</button>;
};
```

### 4. Accessibility
```tsx
// ✅ Always include ARIA labels and semantic HTML
export const Card: React.FC<CardProps> = ({ title, story }) => {
  return (
    <article>
      <h2>{title}</h2>
      <p>{story.summary}</p>
      <a href={story.link} aria-label={`Read more: ${story.title}`}>
        Read Full Article
      </a>
    </article>
  );
};
```

## Styling Guidelines

### CSS Organization
```css
/* Component styles are in src/app/styles/index.css */

/* 1. Parent container */
.component-name {
  /* Layout and spacing */
}

/* 2. Child elements (BEM pattern) */
.component-name__title {
  /* Child styles */
}

.component-name__content {
  /* Child styles */
}

/* 3. Modifiers */
.component-name--active {
  /* Active state */
}

.component-name--disabled {
  /* Disabled state */
}
```

### Using Design Tokens
```tsx
// ✅ Use design tokens from config
import { colors, spacing, typography } from '@/config/design-tokens';

export const MyComponent: React.FC = () => {
  return (
    <div style={{
      color: colors.text,
      padding: spacing.lg,
      fontFamily: typography.fonts.body,
    }}>
      Content
    </div>
  );
};
```

## Performance Optimization

### 1. Memoization
```tsx
// ✅ Memoize components that don't need frequent re-renders
export const GridCard = React.memo(({ story }: GridCardProps) => {
  return (
    <article className="grid-card">
      {/* Card content */}
    </article>
  );
});
```

### 2. Code Splitting
```tsx
// ✅ Lazy load heavy components
const HeavyComponent = lazy(() => import('./HeavyComponent'));

export const Page: React.FC = () => {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <HeavyComponent />
    </Suspense>
  );
};
```

### 3. Image Optimization
```tsx
// ✅ Use Next.js Image component
import Image from 'next/image';

export const Card: React.FC<CardProps> = ({ imageUrl, title }) => {
  return (
    <article>
      <Image
        src={imageUrl}
        alt={title}
        width={300}
        height={200}
        priority={false}
      />
    </article>
  );
};
```

## Error Handling

### Component Error States
```tsx
export const NewsComponent: React.FC<NewsProps> = ({ stories, loading, error }) => {
  if (error) {
    return (
      <ErrorBoundary>
        <div className="error-state">
          <p>Something went wrong</p>
          <button onClick={onRetry}>Retry</button>
        </div>
      </ErrorBoundary>
    );
  }

  if (loading) {
    return <SkeletonLoader />;
  }

  return <Stories stories={stories} />;
};
```

## Testing Components

### Unit Test Template
```tsx
import { render, screen } from '@testing-library/react';
import { MyComponent } from './MyComponent';

describe('MyComponent', () => {
  it('renders with required props', () => {
    render(<MyComponent requiredProp="value" />);
    expect(screen.getByText(/expected text/i)).toBeInTheDocument();
  });

  it('calls onAction when button is clicked', () => {
    const mockOnAction = jest.fn();
    render(<MyComponent requiredProp="value" onAction={mockOnAction} />);
    
    fireEvent.click(screen.getByRole('button'));
    expect(mockOnAction).toHaveBeenCalled();
  });
});
```

## Component Checklist

- [ ] Named using PascalCase descriptive names
- [ ] Has props interface with documentation
- [ ] Uses `React.FC` with typed props
- [ ] Includes docstring explaining purpose
- [ ] Uses semantic HTML elements
- [ ] Includes ARIA labels where needed
- [ ] Handles loading/error states
- [ ] Follows design tokens for styling
- [ ] Callbacks use useCallback if passed to children
- [ ] Heavy logic extracted to custom hooks
- [ ] No prop drilling beyond 1-2 levels
- [ ] Exports via barrel export (index.ts)
- [ ] Tested with unit tests
- [ ] No TypeScript errors

## Export Pattern

### Component Barrel Exports

```tsx
// src/components/index.ts
export { Navbar } from './layout/Navbar';
export { Hero } from './sections/Hero';
export { FeaturedCard } from './cards/FeaturedCard';
```

### Usage
```tsx
// ✅ Clean imports using barrel
import { Navbar, Hero, FeaturedCard } from '@/components';

// ❌ Avoid
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
```

## Common Patterns

### Data Display Pattern
```tsx
export const DataDisplay: React.FC<DataProps> = ({ items, isLoading, error }) => {
  if (isLoading) return <Skeleton />;
  if (error) return <Error message={error} />;
  if (!items.length) return <Empty />;
  
  return (
    <div className="data-display">
      {items.map(item => <Item key={item.id} {...item} />)}
    </div>
  );
};
```

### Form Pattern
```tsx
export const Form: React.FC<FormProps> = ({ onSubmit }) => {
  const [data, setData] = useState<FormData>({});
  const [errors, setErrors] = useState<FormErrors>({});

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await onSubmit(data);
    } catch (error) {
      setErrors(/* error mapping */);
    }
  }, [data, onSubmit]);

  return <form onSubmit={handleSubmit}>{/* form fields */}</form>;
};
```

## Performance Checklist

- [ ] Uses React.memo for expensive components
- [ ] Callbacks wrapped with useCallback
- [ ] Heavy computations in useMemo
- [ ] Images optimized with Next.js Image
- [ ] Unused dependencies removed from useEffect/useCallback
- [ ] Dynamic imports for large components
- [ ] CSS not duplicated across files

## References

- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [Component Naming Best Practices](https://www.robinwieruch.de/react-component-naming/)
- [Web Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
