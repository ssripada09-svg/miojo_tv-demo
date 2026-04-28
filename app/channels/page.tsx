import { channelFamilies } from "@/data/channelFamilies"
import { ChannelFamilyCard } from "@/components/cards/ChannelFamilyCard"
import { StatTile } from "@/components/ui/StatTile"
import { Eyebrow } from "@/components/ui/Eyebrow"

export const metadata = {
  title: "Channels · Miojo TV",
  description: "Eight curated channel families across beauty, wellness, fashion, food, cities, brands, creators, and the Miojo Signal.",
}

export default function ChannelsPage() {
  const totalFollowers = channelFamilies.reduce((s, f) => s + f.followers, 0)
  const totalSub = channelFamilies.reduce((s, f) => s + f.subchannelCount, 0)
  return (
    <div className="container pt-6 md:pt-10 pb-12">
      <header className="mb-8 max-w-[64ch]">
        <Eyebrow num="01">Channel families</Eyebrow>
        <h1 className="h1 mt-3">Eight channel families. One curated network.</h1>
        <p className="lede mt-3">
          Miojo TV is broader than Beauty Days. The product is a channel network — beauty,
          wellness, fashion, food, cities, brand worlds, creators, and the Miojo Signal — all
          held to one editorial standard.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10">
        <StatTile
          variant="teal"
          value={`${totalFollowers.toLocaleString()}+`}
          label="Channel followers across families"
          hint="Counted as channel-level follows, not impressions or reach."
        />
        <StatTile
          variant="gold"
          value={`${totalSub}`}
          label="Subchannels live in Phase 1"
          hint="Each subchannel is a programmed lane — not a tag, not a feed."
        />
        <StatTile
          variant="dark"
          value="Miojo Code"
          label="One editorial standard, every family"
          hint="Channels, partners, and creators clear the same code before they enter the schedule."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {channelFamilies.map((f) => (
          <ChannelFamilyCard key={f.id} family={f} />
        ))}
      </div>

      <section className="mt-12 surface-ink rounded-lg p-6 md:p-8">
        <Eyebrow num="03">The hierarchy</Eyebrow>
        <h2 className="h2 mt-2 max-w-[28ch]">Beauty Days is the launch wedge. The product is the network.</h2>
        <p className="lede mt-3 max-w-[60ch]">
          Beauty Days is the proof node — sponsor relationships, event proof, beauty-brand adjacency,
          and natural conversion paths. The other seven families compound that proof into a network
          that can hold weight outside any single category.
        </p>
      </section>
    </div>
  )
}
