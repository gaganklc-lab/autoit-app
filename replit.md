# Grape App - Autonomous IT Market Research Dashboard

## Overview

Grape App is a full-stack market research dashboard focused on Autonomous IT markets (AIOps, ITSM, RPA, SecOps, AI Observability). It provides deep market insights including TAM projections to 2030, vendor landscapes, competitive analysis, strategic gaps, GTM resources, and news feeds. The app has three main views: a Dashboard overview aggregating all market categories, individual Category detail pages, and an Admin page for CRUD management of all data.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript, bundled by Vite
- **Routing**: Wouter (lightweight client-side router) with three routes: `/` (Dashboard), `/category/:id` (Category detail), `/admin` (Admin panel)
- **State Management**: TanStack React Query for server state, with a centralized query client configured for infinite stale time and no automatic refetching
- **UI Components**: shadcn/ui (new-york style) built on Radix UI primitives with Tailwind CSS v4
- **Styling**: Dark theme by default ("Future Tech" aesthetic), using CSS variables for theming, Inter + Space Grotesk fonts
- **Charts**: Recharts (AreaChart) for market projection visualizations
- **API Layer**: Centralized `client/src/lib/api.ts` module with typed fetch wrappers for all CRUD operations

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript, executed via tsx in development
- **API Design**: RESTful JSON API under `/api/` prefix with full CRUD for 6 resource types:
  - Categories (with slug-based lookup and `/detail` endpoint for aggregated data)
  - Vendors, News Items, Strategic Gaps, Competitive Analysis, GTM Resources (all linked to categories by `categoryId`)
  - Dashboard endpoint (`/api/dashboard`) aggregating all categories with their related data
- **Storage Pattern**: Interface-based storage abstraction (`IStorage` in `server/storage.ts`) backed by Drizzle ORM with PostgreSQL
- **Build**: Custom build script using esbuild for server + Vite for client, outputs to `dist/`

### Data Storage
- **Database**: PostgreSQL (required, via `DATABASE_URL` environment variable)
- **ORM**: Drizzle ORM with `drizzle-zod` for schema validation
- **Schema Location**: `shared/schema.ts` — shared between client and server
- **Tables**: `users`, `categories`, `vendors`, `news_items`, `strategic_gaps`, `competitive_analysis`, `gtm_resources`
- **Key Schema Features**: 
  - Categories store `projections` as JSONB arrays, `useCases` and `trends` as text arrays
  - All child tables reference `categoryId` (integer, not a foreign key constraint in schema)
  - Insert schemas auto-generated via `drizzle-zod`'s `createInsertSchema`
- **Migrations**: Managed via `drizzle-kit push` (schema push approach, not migration files)
- **Seeding**: `server/seed.ts` contains predefined market research data for 5 categories with associated vendors, news, gaps, competitive analysis, and GTM resources

### Development vs Production
- **Development**: Vite dev server with HMR proxied through Express, `tsx` for TypeScript execution
- **Production**: Client built to `dist/public/`, server bundled to `dist/index.cjs`, served via Express static middleware with SPA fallback

### Project Structure
```
client/           → React frontend (Vite root)
  src/
    components/   → Reusable components (Layout, MarketChart, VendorGrid, NewsFeed)
    components/ui/→ shadcn/ui component library
    pages/        → Route-level page components
    lib/          → Utilities (api client, query client, icons)
    hooks/        → Custom React hooks
server/           → Express backend
  index.ts        → App entry, middleware setup
  routes.ts       → API route registration
  storage.ts      → Database storage interface + implementation
  db.ts           → Drizzle/pg pool setup
  seed.ts         → Database seed data
  static.ts       → Production static file serving
  vite.ts         → Dev server Vite integration
shared/           → Shared code between client and server
  schema.ts       → Drizzle database schema + Zod validation schemas
```

## External Dependencies

- **PostgreSQL**: Primary database, connected via `DATABASE_URL` environment variable using `pg` (node-postgres) connection pool
- **Google Fonts**: Inter and Space Grotesk loaded via CDN in `index.html`
- **Recharts**: Client-side charting library for market projection visualizations
- **No authentication currently enforced**: Users table exists in schema but no auth middleware is active on routes
- **Replit-specific plugins**: `@replit/vite-plugin-runtime-error-modal`, `@replit/vite-plugin-cartographer`, `@replit/vite-plugin-dev-banner` (dev only)