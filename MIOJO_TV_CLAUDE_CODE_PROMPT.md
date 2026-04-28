# Claude Code Prompt — Build Miojo TV Phase 1 Demo

## Objective

Build a premium investor-facing PWA demo called **Miojo TV**.

This is **not** a generic streaming app.

It is a product artifact demonstrating Miojo’s broader investor thesis:

> **Ciarra Pardo’s taste, creative judgment, and cultural fluency — proven through work like Fenty — can now be scaled through AI/tech-forward systems for curation, community engagement, content programming, audience intelligence, partner activation, and conversion.**

The demo should help investors understand Miojo as a modern AI/tech-forward lifestyle platform, not a traditional holding company or media startup.

---

## Strategic framing

Miojo TV should feel like:

> **a ritual-anchored curated community-media and intelligence platform for the Miojo world — where beauty, fashion, health, wellness, food, hospitality, brands, creators, and local communities gather around shared interests, and where Miojo turns engagement into first-party intelligence, conversion, and brand-building leverage.**

Research update: the product should be the **anti-feed**, not a generic TV clone. Lean-back behavior in lifestyle works best around rituals: morning reset, getting ready, cooking/hosting, evening wind-down, live salons, city weekends, and event countdowns.

Do not call it a streaming platform in the UI.

Use language like:
- channel system
- community network
- programming layer
- curated guide
- partner programming
- audience intelligence
- conversion surface
- Miojo world

Avoid:
- Netflix for beauty
- YouTube clone
- streaming startup
- generic TV app
- AI-generated content platform

---

## Source documents to read first

Before building, read these files:

### Miojo TV sprint docs
- `workstream/clients/ciarra-pardo/miojo-tv-sprint_2026_04_28/MIOJO_TV_PHASE1_PRD.md`
- `workstream/clients/ciarra-pardo/miojo-tv-sprint_2026_04_28/MIOJO_TV_UI_UX_SPEC.md`
- `workstream/clients/ciarra-pardo/miojo-tv-sprint_2026_04_28/MIOJO_TV_TECH_ARCHITECTURE_V2.md`
- `workstream/clients/ciarra-pardo/miojo-tv-sprint_2026_04_28/MIOJO_TV_CONTENT_OPERATIONS_PLAN.md`
- `workstream/clients/ciarra-pardo/miojo-tv-sprint_2026_04_28/ORACLE_PHASE1_PLANNING_ADDENDUM_REVISED_PLATFORM_FRAMING.md`

### Prior Miojo platform docs
- `workstream/clients/ciarra-pardo/sprint_2026_04_27/PHASE1_BRIEF_V3.md`
- `workstream/clients/ciarra-pardo/sprint_2026_04_27/INVESTOR_POSITIONING_SUBAGENT_MEMO.md`
- `workstream/clients/ciarra-pardo/sprint_2026_04_27/MIOJO_PHASE2_PRD.md`

### Visual system references
The design must fit the Ciarra/Miojo investor deck first, with V9 / Pharos editorial discipline supporting it.

Use the Ciarra/Miojo deck palette explicitly:
- charcoal / near-black foundation: `#0B0F12`, `#14181C`, `#1A1D21`
- Miojo / Pharos teal: `#1FB6B8` for system, signal, live, and intelligence accents
- warm orange / gold: `#E68A3F`, with selective `#F59E0B` for high-value CTAs
- white cards/surfaces: `#FFFFFF`
- muted greys: `#A0A0A0`, `#CCCCCC`, `#888888`
- success/live green: `#22C55E` only for positive/live/approved states

Use deck motifs as product modules:
- `$2.3T`, `10x`, `24/7` stat cards
- “The Fenty Lesson” proof block
- “Your time is the bottleneck → AI/tech scales the playbook” narrative
- capability tiles: `24/7 intelligence`, `consistent quality`, `community data`, `conversion loops`
- human-in-the-loop / quality-control states

Blend with V9 / Pharos editorial logic:
- left-aligned editorial rhythm
- mono eyebrows and hairline rules
- restrained Fraunces accent
- premium, calm motion
- white/cream editorial cards where appropriate

Important visual direction:
- player, guide, and intelligence surfaces may use the deck’s charcoal/dark foundation
- community/explanatory surfaces may use white/cream editorial cards
- do not create a generic beige SaaS app
- do not create a generic black streaming app
- the result should feel like the Ciarra/Miojo deck translated into an interactive product

If local V9 reference files are available, read them before implementation:
- `workstream/website-sprint/V9_REFERENCE_DESIGN_SYSTEM.md`
- `workstream/website-sprint/V9_BRAND_SYSTEM.md`

---

## Repository and save targets

Target GitHub repository:
- `https://github.com/ssripada09-svg/miojo_tv-demo`

Target Google Drive folder for final saved artifacts / synced Mac folder:
- `https://drive.google.com/drive/folders/1sbWg1JIKiTtuBbmkqYPm9DjCL-V5-ypb?usp=drive_link`

Do not overwrite Miojo OS or CACI demo. This is a separate Miojo TV demo sprint.

## Recommended setup

Create or clone the target project/repo. If starting fresh:

```bash
npx create-next-app@latest miojo_tv-demo --ts --tailwind --eslint --app
cd miojo_tv-demo
git remote add origin https://github.com/ssripada09-svg/miojo_tv-demo
npm install lucide-react framer-motion recharts clsx tailwind-merge
```

If the GitHub repo already exists, clone it instead:

```bash
git clone https://github.com/ssripada09-svg/miojo_tv-demo.git
cd miojo_tv-demo
npm install
```

If using an existing Pharos/Miojo component starter, preserve the design system and adapt routes/components for Miojo TV.

## Visual asset access and treatment

Use Ciarra/Miojo deck materials as the visual and tonal grounding. Read the deck extracts and, if PPTX/source assets are locally available, inspect them for colors, visual motifs, typography rhythm, proof blocks, and possible image/icon references.

Relevant local sources may include:
- `workstream/clients/ciarra-pardo/Miojo_Venture_Studio_Pharos_Deck.pptx`
- `workstream/clients/ciarra-pardo/sprint_2026_04_27/source/ciarra_drive/Ciarra Pardo/Miojo_Venture_Studio_Pharos_Deck.pptx`
- `workstream/clients/ciarra-pardo/sprint_2026_04_27/source/ciarra_drive/Pharos Proposal/Ciarra_Pardo_Pitch_Deck.pptx`
- `workstream/clients/ciarra-pardo/sprint_2026_04_27/extracted/Miojo_Venture_Studio_Pharos_Deck.pptx.txt`
- `workstream/clients/ciarra-pardo/sprint_2026_04_27/extracted/Ciarra_Pardo_Pitch_Deck.pptx.txt`

For this first sprint, do not block on perfect visual asset extraction. Use the deck palette and motifs immediately; use tasteful placeholders or generated editorial-style cards where source images/assets are not cleanly available. A later sprint can add richer deck-derived or client-provided visual assets.

---

## Required app routes

Build these routes:

- `/` — Now / Home
- `/guide` — Channel guide
- `/channels` — Channel families
- `/channels/[familySlug]` — Channel family detail pages
- `/community` — Community / city / interest circles
- `/brands-creators` — Brands and creators participation surface
- `/intelligence` — Admin / control room / AI intelligence layer

Optional:
- `/programs/[slug]` if program detail is easier as a route than modal

---

## Required global layout

The app should have:
- responsive shell
- top header or compact app header
- mobile bottom nav
- persistent mini-player state visually represented
- premium cream background
- channel/live system identity
- no generic dark streaming UI

Primary nav labels:
- Now
- Guide
- Channels
- Community
- Intelligence

---

## Required data model in local files

Create local TypeScript data files under `data/`:

- `channelFamilies.ts`
- `channels.ts`
- `programs.ts`
- `schedule.ts`
- `communities.ts`
- `brands.ts`
- `creators.ts`
- `conversionTargets.ts`
- `analytics.ts`
- `aiRecommendations.ts`

Data must feel real and specific. Avoid `Brand X`, `User 1`, lorem ipsum.

Use fictional but plausible content unless approved real names exist.

Include:
- 8 channel families
- 12–16 channels/subchannels
- 35–45 programs
- 8–12 partner/creator examples
- 5 city communities
- 10–14 conversion targets
- 10–12 AI recommendations
- analytics mock data

---

## Channel families to include

1. **Beauty / Beauty Days**
   - Beauty Days Live
   - Get Ready
   - Skin / Hair Rituals
   - Partner Beauty Shelf

2. **Wellness / Health**
   - Soft Life / Reset
   - Movement & Recovery
   - Nutrition Notes
   - Expert Sessions

3. **Fashion / Style**
   - Dress the Mood
   - City Style
   - Creator Closets
   - Trend Watch

4. **Food / Peppers & Bellies**
   - Table
   - Pantry
   - Chef Conversations
   - Hosting Rituals

5. **Cities / Community**
   - Miami
   - New York
   - Los Angeles
   - Mexico City
   - London

6. **Brand Worlds**
   - Partner Spotlight
   - Sponsored Routine
   - Brand Salon
   - Product Drop

7. **Creators / Experts**
   - Creator Rituals
   - Expert Notes
   - Guest Curator Week

8. **Miojo Signal / Mi Ojo**
   - What Miojo Is Watching
   - Founder Notes
   - Brand Breakdowns
   - Trend Signal

---

## Research-informed requirements

Add these concepts throughout the demo:

### Ritual programming rails

Include rails or guide filters for:
- Morning Reset
- Get Ready
- Workday Break
- Cook / Host
- Evening Wind Down
- Weekend City Guide
- Live Salon / Drop

### Miojo Interest Graph

Show how watch/save/RSVP/shop/follow/join actions become audience intelligence:
- category affinity
- city intent
- product intent
- creator affinity
- brand affinity
- community identity

### Miojo Code

Show a quality-control/taste standard in the Intelligence page. Content from creators/brands should have a “Miojo Code” approval state.

### Sponsor ladder / proof package

Show sponsor packages or reporting in the Intelligence/Brands pages:
- Test & Learn
- Engagement + Content Rights
- Strategic Multi-Touch
- Flagship Category Partner

Include mock report metrics: watch time, completion, saves, CTA clicks, RSVP attribution, city breakdown, interest graph overlay.

### AI maturity tiers

In the Intelligence page, separate:
- Demo now: transcripts, summaries, auto-tags, moderation triage, performance synthesis
- Phase 2: audience segmentation, content clustering, content gaps, schedule suggestions, CTA matching
- Later: sponsor reporting automation, rights metadata automation, advanced personalization

---

## Required pages and modules

## 1. `/` — Now / Home

Purpose: make Miojo TV instantly legible.

Required modules:

### Hero current program
- large visual player/poster surface
- channel medallion
- status badge: Live / Loop / Premiere / Partner / Members
- current program title
- editorial description
- CTA row: Watch, Save, Join, RSVP/Shop depending context
- curator note: “Why this matters now”

Hero framing copy should communicate:

> “A living channel system for beauty, wellness, style, food, and the communities around them.”

### On Air Now rail
- 6–8 current channel cards
- progress bars
- statuses
- current program title

### Saved rituals / favorites lane
- pinned rail for saved rituals, favorite channels, and recent programs
- should feel more intentional than algorithmic recommendations

### Community pulse
- active city circles
- trending saved programs
- upcoming events
- member/community prompts

### Conversion band
Cards:
- Join a channel community
- RSVP a Miojo/Beauty Days event
- Explore partner programming
- Partner with Miojo

### Platform proof strip
Four cards:
- Taste-led curation
- AI-assisted programming
- First-party community data
- Brand conversion loops

---

## 2. `/guide` — Channel guide

This is the signature interaction object.

Desktop:
- time filter: Now / Tonight / Weekend / This Week
- ritual filters: Morning Reset / Get Ready / Cook / Host / Evening Wind Down / Live Salon
- channel rows
- horizontal program blocks
- current-time indicator
- persistent `Jump to Live` affordance
- pinned favorites / saved rituals lane
- status labels
- filter chips by family

Mobile:
- stacked channel cards
- segmented time control
- expandable upcoming programs

Each program card:
- title
- time/duration
- family/channel
- host/brand/creator
- CTA icon
- source/status label

---

## 3. `/channels` — Channel families

Show all channel families as premium cards.

Each card:
- name
- description
- subchannel count
- active community/follower mock stat
- primary conversion
- featured program
- CTA to view family

The page must make clear that Miojo TV is broader than Beauty Days.

---

## 4. `/channels/[familySlug]`

Build dynamic family detail pages.

Required modules:
- family hero
- featured program/player card
- subchannel rail
- upcoming schedule
- top programs
- partner/creator highlights
- community stats
- contextual conversion cards
- AI insight panel

Beauty Days should be strong, but not the only polished family.

At minimum ensure these families render well:
- Beauty / Beauty Days
- Wellness / Health
- Fashion / Style
- Food / Peppers & Bellies
- Brand Worlds
- Miojo Signal

---

## 5. `/community`

Purpose: show this is a community platform, not passive media.

Modules:
- interest circles
- city communities
- upcoming gatherings
- saved/reminder behavior mock
- ambassador/creator application CTA
- community data/interest clusters

Metrics:
- channel follows
- city joins
- saved programs
- RSVP intent
- top interests

---

## 6. `/brands-creators`

Purpose: show other brands and influencers can contribute to the platform.

Modules:
- partner brand programming examples
- creator/expert contributor cards
- submission/intake workflow mock
- sponsor package examples
- partner performance sample

Must show:
- how partner content enters the system
- how creators are curated, not open chaos
- how content maps to communities and conversions

---

## 7. `/intelligence`

Purpose: investor-facing admin/control room.

This page is critical. It proves Miojo TV is tech/AI-forward infrastructure.

Modules:

### Programming calendar
- mock schedule grid
- status states: Draft, Needs Review, Approved, Live

### Media library
- asset list/cards
- source type: Miojo, Beauty Days, Partner Upload, Creator Submission, YouTube Embed, Mock
- rights status
- tags
- assigned channel

### Content intake queue
- upload
- external link / YouTube embed
- partner submission
- creator submission
- Beauty Days archive
- Miojo Code review status
- rights status and source label

### AI programming assistant
Cards showing:
- suggested channel fit
- auto-tags
- CTA recommendation
- stale content alert
- audience cluster match
- sponsor report draft

Every AI card should show human approval state.

### Audience intelligence
- interest clusters
- city demand
- channel affinity
- sponsor/product intent

### Partner performance
- exposure
- watch time
- saves
- CTA clicks
- RSVP attribution
- community joins

---

## Components to build

Create reusable components:

- `AppShell`
- `TopNav`
- `BottomNav`
- `HeroPlayer`
- `MiniPlayer`
- `ChannelMedallion`
- `OnAirCard`
- `GuideGrid`
- `MobileGuideStack`
- `ProgramCard`
- `ProgramDetailSheet` or modal
- `ChannelFamilyCard`
- `SubchannelRail`
- `ConversionCard`
- `CommunityPulse`
- `CityCard`
- `CreatorCard`
- `PartnerBrandCard`
- `AIRecommendationCard`
- `AnalyticsCard`
- `MediaLibraryTable`
- `SchedulePlannerMock`

---

## Content source and rights representation

The demo must visibly represent content source and rights discipline. Research found that YouTube embeds are legally useful but commercially constrained; do not imply Miojo can monetize embed-only pages as sponsor inventory.

Program/source labels:
- Miojo Original
- Beauty Days Archive
- Partner Upload
- Creator Submission
- YouTube Embed
- Mock Demo

Rights labels:
- Owned
- Partner Approved
- Creator Licensed
- Embed Only
- Needs Review
- Mock Only
- Miojo Code Approved / Pending

Do not imply YouTube/external videos are owned by Miojo.

Do not implement downloading from YouTube.

---

## AI representation

AI should be backstage/intelligence layer.

Good AI copy:
- “AI suggested this program for Wellness / Reset based on rising saves around sleep and skin recovery.”
- “AI recommends pairing this creator routine with a product CTA, pending editor approval.”
- “AI detected underprogrammed demand in Miami wellness events.”

Bad AI copy:
- “AI creates all content automatically.”
- “Fully autonomous TV network.”
- “AI replaces editorial team.”

Always reinforce:

> Ciarra/Miojo set the taste standard. AI scales organization, timing, intelligence, and execution.

---

## Visual quality bar

The app must feel:
- premium
- editorial
- culturally literate
- consumer/community-facing
- productized
- investor credible

It must not feel:
- like a generic streaming template
- like a YouTube clone
- like a black-box hacker TV app
- like a pastel beauty ecommerce site
- like old CACI/federal dashboard UI

---

## Demo copy principles

Use language around:
- communities
- programming
- cultural signal
- taste
- partner worlds
- creator circles
- conversion
- audience intelligence
- AI-assisted operations

Avoid overusing:
- streaming
- TV platform
- autonomous agents
- SaaS dashboard
- content marketplace

---

## Required final QA

Before finishing:

1. Run `npm run lint` if available.
2. Run `npm run build`.
3. Verify all routes load.
4. Verify responsive mobile layout.
5. Verify no placeholder/lorem copy remains.
6. Verify Beauty Days is a strong proof node but not the whole platform.
7. Verify the Intelligence page clearly shows AI/tech-forward operations.
8. Verify source/rights labels exist for content.
9. Verify the product reads as community/media/data/conversion infrastructure, not generic streaming.

---

## Final handoff standard

The final demo should let Shashank/Ciarra say to investors:

> **Miojo TV is an example of how Miojo builds in the AI era: Ciarra’s creative taste defines the world, and technology scales programming, community, data, partnerships, and conversion without sacrificing quality.**
