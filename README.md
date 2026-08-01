# RWA Pulse Dashboard

![RWA Pulse screenshot](public/README-screenshot.svg)

A polished portfolio-grade **Real World Assets dashboard** designed as a **Telegram Mini App / Super App**. It combines TON wallet connectivity, realistic RWA protocol analytics, portfolio positions, market charts, and protocol comparison flows in a modern Linear + DeFi inspired UI.

> Live demo: `https://your-vercel-url.vercel.app` — replace after deployment.

## Features

- **Telegram Mini App ready** via `@twa-dev/sdk` with `ready()` and `expand()` initialization.
- **TON Connect wallet UI** via `@tonconnect/ui-react` and a public manifest.
- **My Portfolio** view with realistic demo RWA positions, value, PnL, APY, chains, and assets.
- **Market Overview** with total TVL, median APY, tracked protocols, TVL chart, yield comparison, and TVL distribution pie chart.
- **Compare** page with searchable and sortable protocol due-diligence table.
- **Realistic RWA mocks** for Ondo Finance, Centrifuge, Maple Finance, Goldfinch, Backed, and Tangible.
- **Responsive dark-first design** with Tailwind CSS, Radix-style UI primitives, Lucide icons, and Framer Motion.
- **API-ready architecture** split into `components`, `features`, `hooks`, `stores`, `types`, and `lib`.

## Tech Stack

- React 18 + TypeScript + Vite
- Tailwind CSS + Radix-style shadcn/ui primitives
- Zustand
- Recharts
- TON Connect (`@tonconnect/ui-react`)
- Telegram WebApp SDK (`@twa-dev/sdk`)
- Framer Motion + Lucide React

## Project Structure

```txt
src/
  components/ui/       Shared UI primitives
  features/wallet/     TON Connect integration
  features/portfolio/  Portfolio positions and summary
  features/market/     RWA market overview
  features/charts/     Recharts visualizations
  features/compare/    Sortable protocol comparison table
  hooks/               App hooks placeholder
  stores/              Zustand stores
  types/               TypeScript domain types
  lib/                 Utilities and mock data
```

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Telegram / TON Setup

1. Deploy the frontend to Vercel or Cloudflare Pages.
2. Update `public/tonconnect-manifest.json` with your deployed `url` and permanent `iconUrl`.
3. Register a Telegram bot with BotFather.
4. Configure the Mini App URL to point to the deployed frontend.
5. Open the app inside Telegram and connect a TON wallet.

## Data Roadmap

The current app uses realistic mocks in `src/lib/mock-data.ts`. They are intentionally centralized and typed so they can be replaced with:

- DefiLlama API for TVL time series.
- RWA.xyz or Token Terminal for protocol-level metrics.
- Dune Analytics API for custom queries.
- A minimal Hono/Express proxy with edge caching for rate-limited providers.

## Deployment

Recommended setup:

- **Frontend:** Vercel or Cloudflare Pages
- **Backend proxy (optional):** Railway, Render, Fly.io, or Cloudflare Workers

## License

MIT
