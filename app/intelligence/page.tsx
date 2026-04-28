import { aiRecommendations } from "@/data/aiRecommendations"
import { audienceClusters } from "@/data/analytics"
import { partnerBrands } from "@/data/brands"
import { AIRecommendationCard } from "@/components/cards/AIRecommendationCard"
import { SchedulePlannerMock } from "@/components/intelligence/SchedulePlannerMock"
import { MediaLibraryTable } from "@/components/intelligence/MediaLibraryTable"
import { IntakeQueuePanel } from "@/components/intelligence/IntakeQueuePanel"
import { PartnerPerformanceTable } from "@/components/intelligence/PartnerPerformanceTable"
import {
  WatchTimeChart,
  FamilyShareChart,
  CityHeatChart,
} from "@/components/intelligence/AnalyticsCharts"
import { StatTile } from "@/components/ui/StatTile"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { Eyebrow } from "@/components/ui/Eyebrow"
import { compactNumber } from "@/lib/format"

export const metadata = {
  title: "Intelligence · Miojo TV Control Room",
  description:
    "Programming calendar, media library, content intake, AI assistant, audience intelligence, and partner performance — the operating layer behind Miojo TV.",
}

export default function IntelligencePage() {
  const demoNow = aiRecommendations.filter((r) => r.maturity === "demo_now")
  const phase2 = aiRecommendations.filter((r) => r.maturity === "phase_2")
  const later = aiRecommendations.filter((r) => r.maturity === "later")

  const totalSponsorWatch = partnerBrands.reduce((s, b) => s + b.watchTime, 0)
  const totalRsvps = partnerBrands.reduce((s, b) => s + b.rsvpAttribution, 0)
  const totalCtaClicks = partnerBrands.reduce((s, b) => s + b.ctaClicks, 0)
  const topCluster = [...audienceClusters].sort((a, b) => b.size - a.size)[0]

  return (
    <div className="container pt-6 md:pt-10 pb-12">
      <header className="mb-8 max-w-[68ch]">
        <Eyebrow num="01">Control Room · Investor demo</Eyebrow>
        <h1 className="h1 mt-3">The operating layer behind Miojo TV.</h1>
        <p className="lede mt-3">
          Programming calendar, media library, intake, AI assistant, audience
          intelligence, partner performance. The product is curated; the
          operations are quietly AI-scaled. Every recommendation gets a
          human pass.
        </p>
      </header>

      {/* Top KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
        <StatTile variant="teal" value={`${compactNumber(Math.round(totalSponsorWatch / 60))}m`} label="Partner watch-minutes (season)" />
        <StatTile variant="gold" value={`${compactNumber(totalRsvps)}`} label="RSVP attribution (partner)" />
        <StatTile variant="dark" value={`${compactNumber(totalCtaClicks)}`} label="CTA clicks (partner)" />
        <StatTile
          variant="cream"
          value={topCluster.name}
          label="Top audience cluster · this cycle"
          hint={`${compactNumber(topCluster.size)} members · +${(topCluster.growth * 100).toFixed(0)}% / 14d`}
        />
      </div>

      {/* AI maturity tiers */}
      <section className="mb-12">
        <SectionHeader
          num="02"
          eyebrow="AI assistant"
          title="What's built now, what's next, what's later"
          lede="Every AI recommendation is approval-gated. AI never auto-publishes content, sponsor claims, or wellness/health language."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <Pillar
            tone="teal"
            label="Demo now"
            sub="High confidence · cleared today"
            items={[
              "Transcript summaries",
              "Auto-tagging",
              "Moderation triage",
              "Channel-fit suggestions",
              "Stale content alerts",
            ]}
            recs={demoNow.slice(0, 2)}
          />
          <Pillar
            tone="gold"
            label="Phase 2"
            sub="Built next cycle · approval-gated"
            items={[
              "Audience segmentation",
              "Content clustering",
              "Schedule gap detection",
              "Contextual CTA matching",
            ]}
            recs={phase2.slice(0, 2)}
          />
          <Pillar
            tone="cream"
            label="Later"
            sub="Built once data depth supports it"
            items={[
              "Sponsor reporting automation",
              "Rights metadata automation",
              "Advanced personalization",
            ]}
            recs={later.slice(0, 1)}
          />
        </div>
      </section>

      {/* Programming calendar */}
      <section className="mb-12">
        <SectionHeader
          num="03"
          eyebrow="Programming calendar"
          title="What's on air, what's approved, what needs review"
          lede="A live planner across six lead channels. Drag-drop UI is implied; statuses are explicit."
        />
        <SchedulePlannerMock />
      </section>

      {/* Audience intelligence */}
      <section className="mb-12">
        <SectionHeader
          num="04"
          eyebrow="Audience intelligence"
          title="The Miojo Interest Graph, at a glance"
          lede="Engagement, family share, and city attribution — the audience-shaped data layer that makes brand reporting credible without invasive personal tracking."
        />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <WatchTimeChart />
          <FamilyShareChart />
          <CityHeatChart />
        </div>
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {audienceClusters.map((c) => (
            <article key={c.id} className="surface-ink rounded-lg p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="text-[10.5px] mono uppercase tracking-[0.18em] text-[var(--teal)]">
                  Cluster
                </div>
                <span className="text-[10.5px] mono uppercase tracking-[0.16em] text-[var(--teal)]">
                  +{(c.growth * 100).toFixed(0)}% / 14d
                </span>
              </div>
              <h4 className="text-[15.5px] font-semibold mt-1.5">{c.name}</h4>
              <div className="text-[12px] text-white/65 mt-1">
                {compactNumber(c.size)} members · top family {c.topFamily.replace("-", " · ")}
                {c.topCity ? ` · ${c.topCity}` : ""}
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {c.signature.map((s) => (
                  <span key={s} className="text-[10.5px] mono uppercase tracking-[0.16em] px-2 py-0.5 rounded-pill border hairline text-white/65">
                    {s}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Media library */}
      <section className="mb-12">
        <SectionHeader
          num="05"
          eyebrow="Media library"
          title="Every asset has a source, a right, and a channel"
          lede="The library is filtered by source type and rights status by default. Embed-only items are visibly excluded from sponsor adjacency."
        />
        <MediaLibraryTable />
      </section>

      {/* Intake queue */}
      <section className="mb-12">
        <SectionHeader
          num="06"
          eyebrow="Content intake"
          title="The queue between contribution and the schedule"
          lede="Partner uploads, creator submissions, external links, and Beauty Days archive — every item passes the same gates."
        />
        <IntakeQueuePanel />
      </section>

      {/* Partner performance */}
      <section className="mb-12">
        <SectionHeader
          num="07"
          eyebrow="Partner performance"
          title="What sponsors get back · cleared and attributable"
          lede="Watch-minutes, CTA clicks, RSVPs, and audience-cluster overlays — packaged into a sponsor-grade report. AI drafts; humans send."
        />
        <PartnerPerformanceTable />
      </section>

      {/* All AI recs */}
      <section>
        <SectionHeader
          num="08"
          eyebrow="AI recommendations · this cycle"
          title="Every suggestion has a rationale and a status"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {aiRecommendations.map((rec) => (
            <AIRecommendationCard key={rec.id} rec={rec} />
          ))}
        </div>
      </section>
    </div>
  )
}

function Pillar({
  tone,
  label,
  sub,
  items,
  recs,
}: {
  tone: "teal" | "gold" | "cream"
  label: string
  sub: string
  items: string[]
  recs: ReturnType<typeof aiRecommendations.filter>
}) {
  const accent =
    tone === "teal"
      ? "border-[rgba(31,182,184,0.40)] bg-[rgba(31,182,184,0.06)]"
      : tone === "gold"
        ? "border-[rgba(230,138,63,0.40)] bg-[rgba(230,138,63,0.05)]"
        : "border-[rgba(247,244,238,0.30)] bg-[rgba(247,244,238,0.04)]"
  const eyebrowColor =
    tone === "teal" ? "text-[var(--teal)]" : tone === "gold" ? "text-[var(--gold)]" : "text-white/85"
  return (
    <div className={`rounded-lg border p-5 ${accent} flex flex-col gap-4`}>
      <div>
        <div className={`text-[10.5px] mono uppercase tracking-[0.20em] ${eyebrowColor}`}>{label}</div>
        <div className="text-[11.5px] mono uppercase tracking-[0.16em] text-white/55 mt-1">{sub}</div>
      </div>
      <ul className="space-y-1.5 text-[13.5px] text-white/85">
        {items.map((i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="mt-2 w-1 h-1 rounded-full bg-white/50 shrink-0" />
            <span>{i}</span>
          </li>
        ))}
      </ul>
      <div className="space-y-2 mt-2">
        {recs.map((rec) => (
          <AIRecommendationCard key={rec.id} rec={rec} />
        ))}
      </div>
    </div>
  )
}
