import { HeroPlayer } from "@/components/ui/HeroPlayer"
import { OnAirRail } from "@/components/now/OnAirRail"
import { RitualRail } from "@/components/now/RitualRail"
import { CommunityPulse } from "@/components/now/CommunityPulse"
import { ConversionBand } from "@/components/now/ConversionBand"
import { PlatformProofStrip } from "@/components/now/PlatformProofStrip"
import { SavedRituals } from "@/components/now/SavedRituals"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { Eyebrow } from "@/components/ui/Eyebrow"

export default function NowPage() {
  return (
    <div>
      {/* Hero / current program */}
      <section className="container pt-6 md:pt-10">
        <div className="flex flex-col gap-4 mb-5">
          <Eyebrow>The Miojo World, Programmed</Eyebrow>
          <h1 className="h-display max-w-[20ch]">
            A curated channel system for the lives Miojo's communities actually live.
          </h1>
          <p className="lede max-w-[58ch]">
            Beauty, wellness, fashion, food, cities, brand worlds, creators, and the Miojo Signal —
            organised into channels and ritual rails, programmed by Ciarra and her circle, and
            quietly intelligent under the hood. <span className="serif-italic">Not a feed.</span>
          </p>
        </div>
        <HeroPlayer preferredChannelId="ch-beauty-live" />
      </section>

      {/* On Air Now rail */}
      <section className="container mt-12">
        <SectionHeader
          num="03"
          eyebrow="On Air Now"
          title="The whole Miojo world, currently programmed."
          lede="Eight lead channels across the eight families. Tap any to jump to live."
          href="/guide"
          hrefLabel="Open the guide"
        />
        <OnAirRail />
      </section>

      {/* Saved rituals lane */}
      <section className="container mt-12">
        <SavedRituals />
      </section>

      {/* Ritual rails */}
      <section className="container mt-12">
        <SectionHeader
          num="05"
          eyebrow="Ritual rails"
          title="Lifestyle behavior is rhythmic, not algorithmic."
          lede="Pick a ritual — the channel system rebuilds itself around it. This is anti-feed by design."
        />
        <RitualRail />
      </section>

      {/* Community pulse */}
      <section className="container mt-12">
        <CommunityPulse />
      </section>

      {/* Conversion band */}
      <section className="container mt-12">
        <SectionHeader
          num="06"
          eyebrow="Where attention routes"
          title="From watching to action — without the feed."
          lede="Every channel has a conversion job. RSVPs, joins, reservations, partner inquiries — measured, attributed, and fed back into the schedule."
        />
        <ConversionBand />
      </section>

      {/* Platform proof strip */}
      <section className="container mt-12 mb-16">
        <SectionHeader
          num="07"
          eyebrow="What this is, under the hood"
          title="Curated taste plus AI-scaled operations."
          lede="Miojo TV is not a streaming app. It is a community network, a programming layer, and an audience intelligence engine — packaged as a premium product surface."
        />
        <PlatformProofStrip />
      </section>
    </div>
  )
}
