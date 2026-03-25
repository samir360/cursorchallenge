# MedeSafe - Tourist Safety Guide for Medellín

Web app that helps foreign tourists find safe and fun places in Medellín, Colombia. Features an interactive map with color-coded safety zones, curated places, reviews, and favorites.

## Tech Stack

- **Next.js 14** (App Router, Server Components, Server Actions)
- **React 18** + TypeScript + Tailwind CSS
- **Supabase** (PostgreSQL, Google OAuth, Row Level Security)
- **Google Maps** JavaScript API + Places API
- **Docker** for local development
- **Vercel** for deployment

## Getting Started

### Prerequisites

- Node.js 18+
- Docker (for local Supabase)
- Google Cloud Console project with Maps JS API, Places API, and OAuth 2.0 enabled
- Supabase account (for production)

### Local Development

1. Clone and install:

```bash
cd medesafe
npm install
```

2. Copy the env template and fill in your keys:

```bash
cp .env.example .env.local
```

3. Start Supabase locally:

```bash
docker compose up -d
```

4. Run the migrations and seed in your Supabase SQL editor, or connect to the local Postgres and run:

```bash
psql -h localhost -U postgres -d medesafe -f supabase/migrations/001_initial_schema.sql
psql -h localhost -U postgres -d medesafe -f supabase/seed.sql
```

5. Start the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Deploy to Vercel

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Run the migration SQL and seed SQL in the Supabase SQL editor
3. Configure Google OAuth in Supabase Auth > Providers > Google
4. Deploy to Vercel and set environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`
   - `GOOGLE_PLACES_API_KEY`

## Features

- **Interactive Safety Map** - Color-coded zones (green/yellow/red) showing safe, moderate, and dangerous areas
- **Place Discovery** - Curated restaurants, bars, nightlife, coffee shops, parks, museums, shopping, and viewpoints
- **Search & Filter** - Find places by name or category
- **Reviews** - Rate and review places you've visited
- **Favorites** - Save places for later
- **Google Auth** - Sign in with your Google account
