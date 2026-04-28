import { notFound } from "next/navigation"
import Link from "next/link"
import { channelFamilies, getFamily } from "@/data/channelFamilies"
import { channelsForFamily } from "@/data/channels"
import { programsByFamily } from "@/data/programs"
import { conversionTargets } from "@/data/conversionTargets"
import { partnerBrands } from "@/data/brands"
import { creators } from "@/data/creators"
import { aiRecommendations } from "@/data/aiRecommendations"
import { HeroPlayer } from "@/components/ui/HeroPlayer"
import { ProgramCard } from "@/components/cards/ProgramCard"
import { ConversionCard } from "@/components/cards/ConversionCard"
import { PartnerBrandCard } from "@/components/cards/PartnerBrandCard"
import { CreatorCard } from "@/components/cards/CreatorCard"
import { AIRecommendationCard } from "@/components/cards/AIRecommendationCard"
import { ChannelMedallion } from "@/components/ui/ChannelMedallion"
import { StatTile } from "@/components/ui/StatTile"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { Eyebrow } from "@/components/ui/Eyebrow"
import { compactNumber } from "@/lib/format"

export function generateStaticParams() {
  return channelFamilies.map((f) => ({ familySlug: f.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ familySlug: string }> }) {
  const { familySlug } = await params
  const family = getFamily(familySlug)
  if (!family) return {}
  return {
    title: `${family.name} · Miojo TV`,
    description: family.description,
  }
}

export default async function FamilyDetailPage({
  params,
}: {
  params: Promise<{ familySlug: string }>
}) {
  const { familySlug } = await params
  const family = getFamily(familySlug)
  if (!family) notFound()

  const familyChannels = channelsForFamily(family.slug)
  const familyPrograms = programsByFamily(family.slug)
  const familyCtas = conversionTargets.filter((c) => c.family === family.slug).slice(0, 4)
  const familyBrands = partnerBrands.filter((b) =>
    family.slug === "brand-worlds" ? true : familyPrograms.some((p) => p.brandName === b.name),
  ).slice(0, 4)
  const familyCreators = creators.filter((c) => {
    const inFamily = familyPrograms.some((p) => p.creatorName?.includes(c.name))
    return inFamily || c.category.toLowerCase().includes(family.shortName.toLowerCase())
  }).slice(0, 4)
  const familyAi = aiRecommendations.filter((r) =>
    familyPrograms.some((p) => p.id === r.targetEntity) ||
    familyChannels.some((c) => c.id === r.targetEntity),
  ).slice(0, 3)

  return (
    <div className="container pt-6 md:pt-10 pb-12">
      <nav className="text-[11px] mono uppercase tracking-[0.18em] text-white/45 mb-6">
        <Link href="/channels" className="hover:text-white">All channel families</Link>
        <span className="mx-2 text-white/30">/</span>
        <span className="text-white/65">{family.shortName}</span>
      </nav>

      {/* Family hero */}
      <header className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-6 mb-8">
        <div>
          <Eyebrow num="01">Channel family</Eyebrow>
          <h1 className="h1 mt-3 max-w-[18ch]">{family.name}</h1>
          <p className="lede mt-3 max-w-[60ch]">{family.longDescription}</p>
          <div className="mt-5 grid grid-cols-3 gap-3">
            <StatTile
              variant="teal"
              value={compactNumber(family.followers)}
              label="Channel followers"
            />
            <StatTile
              variant="dark"
              value={`${family.subchannelCount}`}
              label="Subchannels live"
            />
            <StatTile
              variant="gold"
              value={`${familyPrograms.length}`}
              label="Programs scheduled"
            />
          </div>
        </div>
        <div className="surface-ink-raised rounded-lg p-6 flex flex-col">
          <Eyebrow tone="mute">Curator note · Ciarra</Eyebrow>
          <p className="serif-italic !text-white/95 text-[1.45rem] leading-snug mt-3">
            {`"${family.curatorNote}"`}
          </p>
          <div className="mt-auto pt-5 border-t hairline">
            <div className="text-[11px] mono uppercase tracking-[0.18em] text-[var(--gold)]">
              Primary conversion
            </div>
            <div className="text-[15px] font-semibold mt-1.5">{family.primaryConversion}</div>
          </div>
        </div>
      </header>

      {/* Featured player */}
      {family.featuredProgramId ? (
        <section className="mb-10">
          <HeroPlayer
            preferredChannelId={familyChannels[0]?.id}
            fallbackProgramId={family.featuredProgramId}
            ledeOverride={`The featured program inside ${family.shortName} right now — and the channel it sits inside.`}
          />
        </section>
      ) : null}

      {/* Subchannels rail */}
      <section className="mb-10">
        <SectionHeader
          num="02"
          eyebrow="Subchannels"
          title={`Inside ${family.shortName} · ${familyChannels.length} programmed lanes`}
          lede="Each subchannel is a programmed slot, not a tag. They share the family's editorial standard."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {familyChannels.map((c) => (
            <article key={c.id} className="surface-ink rounded-lg p-4">
              <div className="flex items-center gap-3">
                <ChannelMedallion number={c.number} accent="teal" />
                <div className="min-w-0">
                  <div className="text-[14px] font-semibold leading-tight truncate">{c.name}</div>
                  <div className="text-[10.5px] mono uppercase tracking-[0.16em] text-white/45 mt-0.5">
                    {compactNumber(c.followers)} follows
                  </div>
                </div>
              </div>
              <p className="text-[12.5px] text-white/65 mt-3 leading-relaxed line-clamp-3">
                {c.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Top programs */}
      <section className="mb-10">
        <SectionHeader
          num="03"
          eyebrow="Top programs"
          title={`What's earning the room in ${family.shortName}`}
          lede="Programs ranked by saves, RSVP attribution, and completion. Editorial overlay first; AI ordering second."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {familyPrograms
            .slice(0, 6)
            .map((p) => (
              <ProgramCard key={p.id} program={p} variant="tile" />
            ))}
        </div>
      </section>

      {/* Partner / creator highlights */}
      {(familyBrands.length > 0 || familyCreators.length > 0) ? (
        <section className="mb-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <SectionHeader
              num="04"
              eyebrow="Partner brands · Miojo Code approved"
              title="Brands inside the family"
            />
            <div className="space-y-3">
              {familyBrands.map((b) => (
                <PartnerBrandCard key={b.id} brand={b} />
              ))}
              {familyBrands.length === 0 ? (
                <div className="surface-ink rounded-lg p-5 text-[13px] text-white/55">
                  No active partner brands inside this family yet — Miojo Code applications are open.
                </div>
              ) : null}
            </div>
          </div>
          <div>
            <SectionHeader
              num="05"
              eyebrow="Creators · invited, not open"
              title="Voices in the family"
            />
            <div className="space-y-3">
              {familyCreators.map((c) => (
                <CreatorCard key={c.id} creator={c} />
              ))}
              {familyCreators.length === 0 ? (
                <div className="surface-ink rounded-lg p-5 text-[13px] text-white/55">
                  Family-aligned creators are added by invitation only — invite list is curated by Ciarra.
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {/* Conversion + AI */}
      <section className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-6">
        <div>
          <SectionHeader
            num="06"
            eyebrow="Where attention routes"
            title="Conversion paths inside the family"
            lede="Each path is measurable, attributable, and fed back into next week's schedule."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {familyCtas.length > 0
              ? familyCtas.map((cta, i) => (
                  <ConversionCard
                    key={cta.id}
                    cta={cta}
                    variant={i === 0 ? "gold" : i === familyCtas.length - 1 ? "cream" : "dark"}
                  />
                ))
              : (
                <div className="surface-ink rounded-lg p-5 text-[13px] text-white/55">
                  Conversion architecture for {family.shortName} is being scheduled.
                </div>
              )}
          </div>
        </div>
        <div>
          <SectionHeader
            num="07"
            eyebrow="AI insight panel"
            title="What AI is suggesting · pending editorial approval"
          />
          <div className="space-y-3">
            {familyAi.length > 0 ? (
              familyAi.map((rec) => <AIRecommendationCard key={rec.id} rec={rec} />)
            ) : (
              <div className="surface-ink rounded-lg p-5 text-[13px] text-white/55">
                No active AI recommendations for this family this cycle.
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
