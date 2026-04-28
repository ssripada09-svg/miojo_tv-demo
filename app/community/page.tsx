import { cityCommunities, interestCircles } from "@/data/communities"
import { CityCard } from "@/components/cards/CityCard"
import { audienceClusters } from "@/data/analytics"
import { ConversionCard } from "@/components/cards/ConversionCard"
import { conversionTargets } from "@/data/conversionTargets"
import { ChannelMedallion } from "@/components/ui/ChannelMedallion"
import { StatTile } from "@/components/ui/StatTile"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { Eyebrow } from "@/components/ui/Eyebrow"
import { compactNumber } from "@/lib/format"
import { ritualLabels } from "@/lib/rituals"
import { ArrowUpRight } from "lucide-react"

export const metadata = {
  title: "Community · Miojo TV",
  description: "Interest circles, city circles, and the gatherings that turn the digital community into a local one.",
}

export default function CommunityPage() {
  const totalCityMembers = cityCommunities.reduce((s, c) => s + c.members, 0)
  const totalCircleMembers = interestCircles.reduce((s, c) => s + c.members, 0)

  const ambassadorCta = conversionTargets.find((c) => c.id === "cta-join-miami")
  const apply = {
    id: "cta-apply-ambassador",
    label: "Apply · City Ambassador",
    type: "apply" as const,
    detail: "We invite ambassadors in Miami, LA, Mexico City, and London — applications open this season.",
    trend: "up" as const,
  }

  return (
    <div className="container pt-6 md:pt-10 pb-12">
      <header className="mb-8 max-w-[68ch]">
        <Eyebrow num="01">Community</Eyebrow>
        <h1 className="h1 mt-3">Community is where the platform stops being content.</h1>
        <p className="lede mt-3">
          Interest circles, city circles, and gatherings — the layer where saved
          rituals become RSVPs, joins become identity, and ambassadors become
          the platform's voice on the ground.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10">
        <StatTile
          variant="teal"
          value={compactNumber(totalCityMembers)}
          label="City circle members"
          hint="Cleared community memberships across five cities."
        />
        <StatTile
          variant="dark"
          value={compactNumber(totalCircleMembers)}
          label="Interest circle members"
          hint="Active interest-circle joiners with at least one save in the last 14 days."
        />
        <StatTile
          variant="gold"
          value="14"
          label="Upcoming gatherings · this season"
          hint="Cleared events across cities, partner activations, and member salons."
        />
      </div>

      {/* City circles */}
      <section className="mb-12">
        <SectionHeader
          num="02"
          eyebrow="City circles"
          title="The five cities Miojo is programming first"
          lede="Each circle is host-led, ambassador-supported, and locally programmed. Beauty Days is the wedge in Miami; the others compound from there."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {cityCommunities.map((c) => (
            <CityCard key={c.id} city={c} />
          ))}
        </div>
      </section>

      {/* Interest circles */}
      <section className="mb-12">
        <SectionHeader
          num="03"
          eyebrow="Interest circles"
          title="Cross-city circles around shared rituals"
          lede="Where city circles are where you live, interest circles are how you live — and they cross cities."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {interestCircles.map((ic, i) => (
            <article key={ic.id} className="surface-ink rounded-lg p-5">
              <div className="flex items-center gap-3">
                <ChannelMedallion number={String(i + 1).padStart(2, "0")} accent="teal" size="sm" />
                <div className="text-[11px] mono uppercase tracking-[0.18em] text-white/55">
                  {ic.familySlug.replace("-", " · ")}
                </div>
              </div>
              <h3 className="h3 mt-3">{ic.name}</h3>
              <p className="text-[13.5px] text-white/70 mt-2 leading-relaxed">{ic.description}</p>
              <div className="mt-4 grid grid-cols-3 gap-3 text-[10.5px] mono uppercase tracking-[0.16em] text-white/55">
                <div>
                  <div className="text-white/40">Members</div>
                  <div className="text-white/85 text-[12.5px] mt-0.5">{compactNumber(ic.members)}</div>
                </div>
                <div>
                  <div className="text-white/40">Weekly active</div>
                  <div className="text-white/85 text-[12.5px] mt-0.5">{compactNumber(ic.weeklyActive)}</div>
                </div>
                <div>
                  <div className="text-white/40">Top ritual</div>
                  <div className="text-white/85 text-[12.5px] mt-0.5 truncate">{ritualLabels[ic.topRitual]}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Audience clusters */}
      <section className="mb-12">
        <SectionHeader
          num="04"
          eyebrow="Miojo Interest Graph"
          title="How watching becomes intelligence"
          lede="Saves, RSVPs, follows, and shop clicks compound into clusters — the audience-shaped data layer that quietly compounds under the product."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {audienceClusters.map((c) => (
            <article key={c.id} className="surface-ink rounded-lg p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-[10.5px] mono uppercase tracking-[0.18em] text-[var(--teal)]">
                    Cluster
                  </div>
                  <h4 className="text-[15.5px] font-semibold mt-1.5">{c.name}</h4>
                </div>
                <div className="text-right">
                  <div className="text-[18px] font-semibold tabular-nums">{compactNumber(c.size)}</div>
                  <div className="text-[10.5px] mono uppercase tracking-[0.16em] text-[var(--teal)]">
                    +{(c.growth * 100).toFixed(0)}% / 14d
                  </div>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {c.signature.map((s) => (
                  <span
                    key={s}
                    className="text-[10.5px] mono uppercase tracking-[0.16em] px-2 py-0.5 rounded-pill border hairline text-white/65"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <div className="mt-3 pt-3 border-t hairline flex items-center justify-between text-[10.5px] mono uppercase tracking-[0.16em] text-white/55">
                <span>Top family · {c.topFamily.replace("-", " · ")}</span>
                {c.topCity ? <span>{c.topCity}</span> : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Ambassador and join CTAs */}
      <section className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-6">
        <div className="surface-cream rounded-lg p-6 md:p-8">
          <Eyebrow tone="mute">Ambassador & creator path</Eyebrow>
          <h3 className="h3 mt-2 !text-[var(--ink)]">
            We invite — we don't accept submissions.
          </h3>
          <p className="text-[14px] text-[#3a3a3a] mt-3 leading-relaxed">
            Miojo TV is a curated network. Creators and ambassadors enter
            through the Miojo Code — a documented taste, tone, and category
            standard. Apply for a city or guest-curator week below; the team
            reads every application.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <button className="inline-flex items-center gap-2 rounded-pill bg-[var(--ink)] text-white text-[12px] font-semibold tracking-[0.04em] px-3.5 py-2">
              Apply · City Ambassador <ArrowUpRight size={13} />
            </button>
            <button className="inline-flex items-center gap-2 rounded-pill border border-[rgba(11,15,18,0.20)] text-[var(--ink)] text-[12px] font-semibold tracking-[0.04em] px-3.5 py-2">
              Apply · Guest Curator Week <ArrowUpRight size={13} />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {ambassadorCta ? <ConversionCard cta={ambassadorCta} variant="gold" /> : null}
          <ConversionCard cta={apply} variant="dark" />
        </div>
      </section>
    </div>
  )
}
