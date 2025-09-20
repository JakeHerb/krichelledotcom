# Overview

This is a romantic anniversary landing page for Krichelle Lately - a deeply personal gift website celebrating 12 years of love. The site opens like a present with an animated gift wrap that reveals a beautiful, single-page experience. It features elegant sections including inspirational quotes, fake news articles about Krichelle's accomplishments, a Twitter-like social feed, photo slideshow, and a heartfelt dedication. The design emphasizes a premium, romantic aesthetic with sophisticated animations and a mobile-first approach.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with custom design system and shadcn/ui components
- **Animations**: Framer Motion for gift wrap animations, scrolling effects, and transitions
- **Typography**: Google Fonts (Playfair Display for headings, Inter for body text)
- **Responsive Design**: Mobile-first approach with breakpoint-based layouts

## Component Structure
- **Modular Components**: Each section is a separate component (GiftWrap, Hero, QuoteTrio, Articles, SocialFeed, Slides, Dedication)
- **Section Wrapper**: Consistent Section component for spacing and layout
- **UI Components**: Comprehensive shadcn/ui component library for consistent design patterns
- **Modal System**: Article modal with backdrop blur and keyboard navigation
- **Carousel System**: Custom horizontal scroll implementation for photo slideshow

## Design System
- **Color Palette**: Light theme with warm, romantic colors instead of dark mode
- **Custom CSS Variables**: HSL color system with CSS custom properties
- **Spacing**: Tailwind's consistent spacing units (4, 8, 12, 16, 24)
- **Animation System**: Respect for reduced motion preferences with graceful fallbacks

## State Management
- **Local Component State**: React useState for component-specific interactions
- **Modal State**: Centralized modal state for article viewing
- **Auto-playing Elements**: Timer-based state for social feed carousel with interaction handling

## Content Management
- **Static Content**: All content stored in `/content/content.ts` for easy editing
- **Structured Data**: TypeScript interfaces for quotes, articles, social posts, and slides
- **Asset Management**: Organized asset structure for images and placeholders

## Backend Architecture
- **Express.js Server**: Node.js backend with TypeScript
- **Minimal API**: Currently focused on serving static content
- **Development Setup**: Vite dev server integration with HMR support

## Data Storage
- **Database**: PostgreSQL with Drizzle ORM configured
- **Connection**: Neon Database serverless connection
- **Schema**: Basic user schema defined but not actively used
- **Session Management**: Connect-pg-simple for session storage (configured but not implemented)

# External Dependencies

## Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Router (wouter)
- **Build Tools**: Vite, TypeScript, PostCSS, Autoprefixer
- **Animation**: Framer Motion for sophisticated animations
- **Styling**: Tailwind CSS with custom configuration

## UI Component Library
- **Radix UI**: Complete suite of accessible UI primitives
- **shadcn/ui**: Pre-built component library built on Radix
- **Lucide React**: Icon library for consistent iconography

## Database & Backend
- **Database**: Neon Database (PostgreSQL serverless)
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Server**: Express.js with TypeScript support
- **Development**: tsx for TypeScript execution

## Development Tools
- **Replit Integration**: Cartographer plugin and runtime error overlay
- **Code Quality**: ESBuild for production builds
- **Asset Management**: Vite asset handling with path aliases

## Form & Data Handling
- **React Hook Form**: Form state management with validation
- **Zod**: Schema validation and type inference
- **TanStack Query**: Data fetching and caching (configured but minimal usage)

## Production Considerations
- **Build Process**: Vite build with ESBuild bundling for server
- **Asset Optimization**: Automatic asset optimization through Vite
- **Font Loading**: Google Fonts with preconnect optimization
- **Performance**: Lazy loading and code splitting ready