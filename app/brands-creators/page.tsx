import { partnerBrands, packageLabel } from "@/data/brands"
import { creators } from "@/data/creators"
import { intakeQueue } from "@/data/intake"
import { conversionTargets } from "@/data/conversionTargets"
import { PartnerBrandCard } from "@/components/cards/PartnerBrandCard"
import { CreatorCard } from "@/components/cards/CreatorCard"
import { ConversionCard } from "@/components/cards/ConversionCard"
import { StatTile } from "@/components/ui/StatTile"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { Eyebrow } from "@/components/ui/Eyebrow"
import { Clock, FileCheck, Sparkles } from "lucide-react"
import { compactNumber } from "@/lib/format"

export const metadata = {
  title: "Brands & Creators · Miojo TV",
  description: "How aligned brands and invited creators participate inside Miojo TV — Miojo Code, sponsor ladder, intake, and partner performance.",
}

export default function BrandsCreatorsPage() {
  const totalBrands = partnerBrands.length
  const totalCreators = creators.length
  const totalWatchTime = partnerBrands.reduce((s, b) => s + b.watchTime, 0)

  const apply = {
    id: "cta-apply-brand",
    label: "Partner with Miojo",
    type: "partner" as const,
    detail: "Apply to enter Brand Worlds. Miojo Code first; schedule second.",
    trend: "up" as const,
  }
  const applyCreator = {
    id: "cta-apply-creator",
    label: "Apply · Guest Curator Week",
    type: "apply" as const,
    detail: "Invited creators only — but applications open seasonally for guest curator weeks.",
    trend: "up" as const,
  }
  const sponsorReport = conversionTargets.find((c) => c.id === "cta-partner-with-miojo") ?? apply

  return (
    <div className="container pt-6 md:pt-10 pb-12">
      <header className="mb-8 max-w-[64ch]">
        <Eyebrow num="01">Brands & Creators</Eyebrow>
        <h1 className="h1 mt-3">Aligned brands and invited creators — inside the Miojo Code.</h1>
        <p className="lede mt-3">
          Brands rent context inside taste, not slots inside noise. Creators are
          invited, not submitted. The Miojo Code is the editorial standard
          everyone clears before they enter the schedule.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10">
        <StatTile variant="gold" value={`${totalBrands}`} label="Active partner brands" hint="Brands inside Brand Worlds, by category and package." />
        <StatTile variant="teal" value={`${totalCreators}`} label="Invited creators" hint="Creators contributing across families. Open submissions: closed." />
        <StatTile variant="dark" value={`${compactNumber(Math.round(totalWatchTime / 60))}m`} label="Sponsor watch-minutes (this season)" hint="Cleared, attributable watch time across partner programs." />
      </div>

      {/* Sponsor ladder */}
      <section className="mb-12">
        <SectionHeader
          num="02"
          eyebrow="Sponsor ladder"
          title="Four packages — editorial-shaped, not media-shaped"
          lede="Brands enter at Test & Learn and graduate up. Each tier expands content rights, multi-touch surface, and the depth of audience reporting."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {(
            [
              {
                tier: "test_learn",
                what: "One sponsored segment with basic reporting.",
                guard: "No category exclusivity. Single channel placement.",
              },
              {
                tier: "engagement_rights",
                what: "Series integration plus limited content rights.",
                guard: "Adjacent placement only. Clipping rights narrow.",
              },
              {
                tier: "strategic_multi",
                what: "Content + event + community + first-party data capture.",
                guard: "Multi-touch surface. Audience cluster overlay shared.",
              },
              {
                tier: "flagship_category",
                what: "Category exclusivity, seasonal programming, full reports.",
                guard: "One per category. Editorial overlay required.",
              },
            ] as const
          ).map((row) => (
            <article key={row.tier} className="surface-ink rounded-lg p-5">
              <div className="text-[10.5px] mono uppercase tracking-[0.18em] text-[var(--gold)]">
                {packageLabel(row.tier)}
              </div>
              <p className="text-[14px] mt-3 leading-relaxed">{row.what}</p>
              <p className="text-[12.5px] text-white/55 mt-3 leading-relaxed">
                <span className="text-white/65 font-medium">Guard ·</span> {row.guard}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Active partner brands */}
      <section className="mb-12">
        <SectionHeader
          num="03"
          eyebrow="Partner brands · Miojo Code cleared"
          title="The brands inside Miojo TV right now"
          lede="Each brand cleared the Miojo Code before its first partner program scheduled. Status, package, and partner performance shown."
          href="/intelligence"
          hrefLabel="See partner performance"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {partnerBrands.map((b) => (
            <PartnerBrandCard key={b.id} brand={b} />
          ))}
        </div>
      </section>

      {/* Creator/expert contributors */}
      <section className="mb-12">
        <SectionHeader
          num="04"
          eyebrow="Creators & experts · invited only"
          title="The voices contributing across families"
          lede="Creators enter through invitation and the Miojo Code. Open submissions are closed by design — curation is the product."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {creators.map((c) => (
            <CreatorCard key={c.id} creator={c} />
          ))}
        </div>
      </section>

      {/* Intake workflow */}
      <section className="mb-12">
        <SectionHeader
          num="05"
          eyebrow="Intake workflow"
          title="How partner and creator content enters the system"
          lede="Every contribution passes a documented path: source captured, rights confirmed, Miojo Code reviewed, channel assigned, schedule approved."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
          {[
            { icon: Clock, label: "Submitted", body: "Partner or creator uploads asset or external link with a structured rights questionnaire." },
            { icon: FileCheck, label: "Miojo Code review", body: "Editorial pass for visual standard, tone, claims, sponsor adjacency, and category fit." },
            { icon: Sparkles, label: "AI overlay + human approval", body: "AI suggests channel fit, tags, CTA, and audience cluster. Editor approves before schedule." },
          ].map((step) => {
            const Icon = step.icon
            return (
              <article key={step.label} className="surface-ink rounded-lg p-5">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-[rgba(31,182,184,0.10)] border border-[rgba(31,182,184,0.40)] flex items-center justify-center text-[var(--teal)]">
                    <Icon size={13} strokeWidth={1.8} />
                  </span>
                  <div className="text-[10.5px] mono uppercase tracking-[0.18em] text-[var(--teal)]">
                    {step.label}
                  </div>
                </div>
                <p className="text-[13.5px] text-white/70 mt-3 leading-relaxed">{step.body}</p>
              </article>
            )
          })}
        </div>

        <div className="surface-ink rounded-lg overflow-hidden">
          <div className="px-5 py-3.5 border-b hairline text-[10.5px] mono uppercase tracking-[0.18em] text-white/55 flex items-center gap-3">
            <span>Live intake queue · {intakeQueue.length} items</span>
            <span className="ml-auto text-[var(--teal)]">8 awaiting Miojo Code</span>
          </div>
          <div className="divide-y hairline">
            {intakeQueue.map((it) => {
              const statusTone =
                it.status === "approved"
                  ? "tag-loop"
                  : it.status === "rejected"
                    ? "tag-partner"
                    : it.status === "miojo_code_pending"
                      ? "tag-premiere"
                      : "tag-members"
              const statusLabel =
                it.status === "approved"
                  ? "Approved"
                  : it.status === "rejected"
                    ? "Rejected"
                    : it.status === "miojo_code_pending"
                      ? "Miojo Code · pending"
                      : "Needs review"
              return (
                <div key={it.id} className="px-5 py-4 grid grid-cols-1 md:grid-cols-[1fr_180px_180px_140px] gap-3 items-center">
                  <div className="min-w-0">
                    <div className="text-[14px] font-semibold leading-tight truncate">{it.title}</div>
                    <div className="text-[11px] mono uppercase tracking-[0.16em] text-white/55 mt-0.5 truncate">
                      {it.source.replace(/_/g, " ")} · {it.contributor}
                    </div>
                  </div>
                  <div className="text-[11.5px] text-white/65 leading-snug">{it.notes}</div>
                  <div className="text-[10.5px] mono uppercase tracking-[0.16em] text-white/55">
                    Family · {it.proposedFamily.replace("-", " · ")}
                    <div className="text-white/45 mt-0.5">Submitted · {it.submittedAt}</div>
                  </div>
                  <div className="flex md:justify-end">
                    <span className={`tag-status ${statusTone}`}>{statusLabel}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Apply CTAs */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <ConversionCard cta={apply} variant="gold" eyebrow="Brand application" />
        <ConversionCard cta={applyCreator} variant="dark" eyebrow="Creator application" />
        <ConversionCard cta={sponsorReport} variant="cream" eyebrow="Sample sponsor report" detail="See how partners measure inside Miojo TV — watch time, completion, saves, RSVPs, and audience cluster overlays." />
      </section>
    </div>
  )
}
