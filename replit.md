# Satoshi Converter - Bitcoin Price Calculator

## Overview

This is a Bitcoin price converter application that allows users to convert fiat currency amounts to Bitcoin and Satoshis (the smallest unit of Bitcoin). The application provides real-time Bitcoin price data, supports multiple currencies, and features a mobile-optimized interface with light/dark theme support.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for development and build processes
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom Bitcoin-themed color variables
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for client-side routing
- **Theme Management**: Custom theme provider with localStorage persistence

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **API Architecture**: RESTful API endpoints for Bitcoin price data
- **External Integration**: CoinGecko API for real-time Bitcoin price fetching

### Development Setup
- **Package Manager**: npm
- **TypeScript Configuration**: Shared types between client and server
- **Hot Reload**: Vite HMR for development
- **Build Process**: Vite for client build, esbuild for server bundling

## Key Components

### Database Schema
- **bitcoin_prices**: Stores Bitcoin prices for different currencies with timestamps
- **app_settings**: Key-value store for application configuration
- Uses Drizzle ORM with Zod for type-safe database operations

### API Endpoints
- `GET /api/bitcoin/prices` - Retrieve all Bitcoin prices
- `GET /api/bitcoin/price/:currency` - Get price for specific currency
- `POST /api/bitcoin/prices/refresh` - Update prices from external API
- `GET /api/currencies` - List supported currencies
- `GET /api/quick-reference/:currency` - Get quick reference conversion data

### Frontend Features
- **Currency Converter**: Real-time conversion between fiat and Bitcoin/Satoshis
- **Multi-currency Support**: 24 currencies from top Bitcoin-adopting countries including USD, EUR, GBP, JPY, CAD, AUD, INR, NGN, IDR, VND, BRL, MXN, ARS, VES, TRY, SGD, AED, CHF, KRW, THB, PHP, ZAR, RUB, CNY
- **Quick Reference Grid**: Pre-calculated common conversion amounts
- **Historical Comparison**: Shows Bitcoin's deflationary benefits over time
- **Feature Flag System**: Private testing of experimental features
- **Donation Section**: Bitcoin address display with QR code placeholder
- **Theme Toggle**: Light/dark mode with system preference detection
- **Offline Detection**: Network status monitoring and offline handling
- **Mobile Optimization**: Responsive design with touch-friendly interface
- **Auto Price Updates**: Bitcoin prices refresh every 60 seconds automatically

### Storage Layer
- **Production**: PostgreSQL database with Drizzle ORM
- **Development**: In-memory storage implementation for testing
- **Interface-based Design**: Swappable storage implementations

## Data Flow

1. **Price Updates**: CoinGecko API → Server → Database → Client
2. **User Input**: Client → Real-time conversion calculations → Display
3. **Theme State**: Client → localStorage → Theme provider → UI components
4. **Network Status**: Browser APIs → React state → UI indicators

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: PostgreSQL connection for serverless environments
- **drizzle-orm**: Type-safe database ORM
- **@tanstack/react-query**: Server state management
- **@radix-ui/***: Headless UI components
- **tailwindcss**: Utility-first CSS framework
- **wouter**: Lightweight client-side routing

### Development Dependencies
- **vite**: Build tool and development server
- **typescript**: Type safety and IntelliSense
- **esbuild**: Server-side bundling

### External APIs
- **CoinGecko API**: Real-time Bitcoin price data
- **Replit Integration**: Development environment optimizations

## Deployment Strategy

### Build Process
- **Client**: Vite builds React application to `dist/public`
- **Server**: esbuild bundles Node.js server to `dist/index.js`
- **Database**: Drizzle migrations manage schema changes

### Environment Configuration
- **Development**: Uses Vite dev server with Express API proxy
- **Production**: Express serves static files and API routes
- **Database**: PostgreSQL connection via environment variable

### Replit Configuration
- **Modules**: Node.js 20, Web, PostgreSQL 16
- **Auto-deployment**: Configured for Replit's autoscale deployment
- **Development**: Hot reload on port 5000

## SEO Strategy & Optimization

### Target Keywords (Implemented)
- **Primary**: bitcoin to satoshi converter, satoshi to btc calculator, btc to sats converter
- **Secondary**: satoshi to usd converter, bitcoin satoshi calculator, sats to bitcoin converter
- **Long-tail**: bitcoin unit conversion, satoshi denomination, crypto unit calculator, bitcoin divisibility
- **Educational**: what is a satoshi, how many satoshis in bitcoin, convert bitcoin to sats online

### SEO Implementation
- **Title Tag**: Optimized for "Bitcoin to Satoshi Converter | Free BTC to Sats Calculator with Live USD Price"
- **Meta Description**: 160-character description targeting primary keywords and value proposition
- **Schema Markup**: WebApplication and SoftwareApplication structured data for rich snippets
- **Content Sections**: FAQ section targeting 8+ common Bitcoin/Satoshi questions
- **Feature Cards**: Educational content explaining calculator functionality
- **H1/H2 Tags**: Properly structured headings targeting search terms
- **Sitemap/Robots**: XML sitemap and robots.txt for search engine crawling

### Competition Analysis
- Major players: Kraken, Coinbase, Bitcoin Magazine, BlockchainCenter
- Strategy: Focus on mobile-first design, 24+ currency support, and educational content
- Differentiators: Real-time updates, historical comparison, advanced calculator features

## Changelog

```
Changelog:
- January 28, 2025: Implemented comprehensive SEO optimization targeting 10+ high-value Bitcoin converter keywords with FAQ section, structured data, and educational content
- July 13, 2025: Expanded currency support to 24 top Bitcoin-adopting countries including major emerging markets (INR, NGN, IDR, VND, BRL, MXN, ARS, TRY, etc.) and added RUB, CNY by user request
- June 24, 2025: Added feature flag system and historical Bitcoin comparison feature
- June 22, 2025: Completed Satoshi Converter with real Bitcoin donations integration
- June 21, 2025: Initial setup
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
Converter should always be visible with $1 default value.
Currency selection should persist between page visits.
```