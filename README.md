# AutoIT App - Autonomous IT Market Research Dashboard

A full-stack enterprise-grade market research application for the Autonomous IT landscape, tracking 6 key market categories with deep strategic intelligence including TAM projections to 2030, vendor landscapes, competitive analysis, and premium insights.

## Features

- **Dashboard Overview** - Aggregated view of all market categories with total addressable market stats, growth rates, and combined market projections
- **6 Market Categories** - Deep-dive pages for each segment:
  - AIOps / Observability
  - ITOM / ITSM
  - Intelligent Automation / RPA
  - Security Operations
  - Observability & Evals for AI
  - Security for AI
- **Market Projections** - Interactive area charts showing TAM growth through 2030 with CAGR indicators
- **Vendor Landscape** - Market leaders and emerging challengers with revenue/funding data
- **Premium Intelligence** - Strategic Gaps, Competitive Analysis, and GTM Resources for each category
- **Admin Console** - Full CRUD management for all data entities across categories
- **Dark Theme** - Enterprise "Future-Tech" aesthetic with purple accent colors

## Tech Stack

### Frontend
- React 18 + TypeScript
- Vite (bundler + HMR)
- Wouter (routing)
- TanStack React Query (server state)
- shadcn/ui + Radix UI + Tailwind CSS v4
- Recharts (data visualization)

### Backend
- Node.js + Express 5
- TypeScript (via tsx)
- RESTful JSON API

### Database
- PostgreSQL
- Drizzle ORM + drizzle-zod validation

## Project Structure

```
client/               React frontend (Vite root)
  src/
    components/       Reusable components (Layout, MarketChart, VendorGrid, NewsFeed)
    components/ui/    shadcn/ui component library
    pages/            Route-level page components (Dashboard, CategoryPage, AdminPage)
    lib/              Utilities (API client, query client, icon mapping)
    hooks/            Custom React hooks
server/               Express backend
  index.ts            App entry, middleware setup
  routes.ts           API route registration
  storage.ts          Database storage interface + Drizzle implementation
  db.ts               Database connection pool setup
  seed.ts             Database seed data for all 6 categories
shared/               Shared code between client and server
  schema.ts           Drizzle database schema + Zod validation schemas
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard` | Aggregated dashboard data for all categories |
| GET | `/api/categories` | List all categories |
| GET | `/api/categories/:slug/detail` | Category with all related data |
| POST/PATCH/DELETE | `/api/categories` | Category CRUD |
| POST/PATCH/DELETE | `/api/vendors` | Vendor CRUD |
| POST/PATCH/DELETE | `/api/news` | News item CRUD |
| POST/PATCH/DELETE | `/api/gaps` | Strategic gap CRUD |
| POST/PATCH/DELETE | `/api/competitive` | Competitive analysis CRUD |
| POST/PATCH/DELETE | `/api/gtm` | GTM resource CRUD |

## Getting Started

1. Ensure PostgreSQL is available via `DATABASE_URL` environment variable
2. Install dependencies:
   ```bash
   npm install
   ```
3. Push database schema:
   ```bash
   npx drizzle-kit push
   ```
4. Seed the database:
   ```bash
   npx tsx server/seed.ts
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```

The app will be available at `http://localhost:5000`.

## License

MIT
