# Miojo TV — Phase 1 Investor Demo

A premium investor-facing PWA prototype for **Miojo TV** — a curated community-media and intelligence platform for the Miojo world. This demo proves Miojo can build modern, AI/tech-forward lifestyle infrastructure: Ciarra's taste defines the world; technology scales programming, community, data, partnerships, and conversion.

> **This is not a streaming platform.** It is an editorial channel guide + community hub + brand conversion surface + audience intelligence engine.

## Stack

- Next.js 15 (App Router) + React 19
- TypeScript, Tailwind CSS 3.4
- Framer Motion, Lucide icons, Recharts
- Local TS data files (no backend)

## Routes

- `/` — **Now** — hero current program, on-air rail, ritual rails, community pulse, conversion band, platform proof
- `/guide` — Channel guide with ritual + time filters and current-time indicator
- `/channels` — Channel families overview
- `/channels/[familySlug]` — Family detail (Beauty, Wellness, Fashion, Food, Cities, Brand Worlds, Creators, Miojo Signal)
- `/community` — Interest circles, city circles, gatherings, ambassador CTA
- `/brands-creators` — Partner programming, creator/expert contributors, intake mock, sponsor ladder
- `/intelligence` — Programming calendar, media library, intake queue, AI assistant, audience clusters, partner performance

## Local development

```bash
npm install
npm run dev
```

## Visual system

- Charcoal / near-black foundation: `#0B0F12`, `#14181C`, `#1A1D21`
- Miojo / Pharos teal accent: `#1FB6B8` (system, live, intelligence)
- Warm orange / gold conversion accent: `#E68A3F`, with `#F59E0B` for high-value CTAs
- Editorial off-cream surfaces for community/explanatory cards
- Typography: Inter (body), Fraunces (editorial italic), JetBrains Mono (eyebrows / mono labels)
