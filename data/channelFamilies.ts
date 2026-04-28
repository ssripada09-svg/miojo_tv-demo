import type { ChannelFamily } from "./types"

export const channelFamilies: ChannelFamily[] = [
  {
    id: "fam-beauty",
    slug: "beauty",
    name: "Beauty / Beauty Days",
    shortName: "Beauty",
    description:
      "The proof node — Beauty Days community, sponsor-backed routines, and the rituals that built Miojo's first audience.",
    longDescription:
      "Beauty / Beauty Days is the launch wedge of Miojo TV — a curated, sponsor-backed channel family built around live events, get-ready rituals, and the artists, brands, and community that already follow Ciarra's edit. It is the proof that a founder-curated community can hold sponsor inventory at scale.",
    accent: "gold",
    glyph: "✦",
    primaryAudience: "Beauty community members, Beauty Days regulars, founders and artists in the orbit",
    primaryConversion: "RSVP Beauty Days · Save the routine",
    subchannelCount: 5,
    followers: 184_200,
    featuredProgramId: "prog-beauty-1",
    curatorNote:
      "Beauty Days is where the community shows up in person. The channel is what keeps them in the room the rest of the week.",
  },
  {
    id: "fam-wellness",
    slug: "wellness",
    name: "Wellness / Health",
    shortName: "Wellness",
    description:
      "Soft Life resets, recovery, nutrition, and expert sessions for the people who treat wellness as identity, not a hobby.",
    longDescription:
      "Wellness / Health is Miojo's daily rhythm channel — morning resets, nervous-system work, expert nutrition notes, and recovery rituals. It is built for repeat sessions, not one-time inspiration.",
    accent: "teal",
    glyph: "◐",
    primaryAudience: "Wellness members, recovery and longevity-curious adults, ritual builders",
    primaryConversion: "Join the Reset circle · Save your ritual",
    subchannelCount: 4,
    followers: 96_800,
    featuredProgramId: "prog-wellness-1",
    curatorNote: "Wellness is the channel people open before they make the bed.",
  },
  {
    id: "fam-fashion",
    slug: "fashion",
    name: "Fashion / Style",
    shortName: "Fashion",
    description:
      "Dress the Mood, City Style, creator closets, and the signal layer behind what aligned brands are actually wearing.",
    longDescription:
      "Fashion / Style is the cultural-signal channel of Miojo TV — taste-led edits, creator closets, and trend-watch programming that doesn't behave like a feed. It is the surface where partner fashion brands, capsule drops, and citywide style pulse all meet.",
    accent: "cream",
    glyph: "◎",
    primaryAudience: "Style-led members, creators, fashion-adjacent founders, capsule shoppers",
    primaryConversion: "Save the look · Follow the closet",
    subchannelCount: 4,
    followers: 71_400,
    featuredProgramId: "prog-fashion-1",
    curatorNote: "Fashion here is not feed-bait. It's a guided room with one editor and many friends.",
  },
  {
    id: "fam-food",
    slug: "food",
    name: "Food / Peppers & Bellies",
    shortName: "Food",
    description:
      "Table conversations, pantry rituals, hosting playbooks, and the chefs and residencies inside Miojo's hospitality circle.",
    longDescription:
      "Food / Peppers & Bellies is Miojo's hospitality channel — recipes, hosting rituals, and the ongoing dinner conversation that turns audiences into guests. It folds restaurant residencies, chef interviews, and pantry programming into one community-shaped surface.",
    accent: "fire",
    glyph: "◈",
    primaryAudience: "Food-led hosts, dinner-curious community, residency and restaurant followers",
    primaryConversion: "Reserve the dinner · Save the recipe",
    subchannelCount: 4,
    followers: 58_900,
    featuredProgramId: "prog-food-1",
    curatorNote: "Peppers & Bellies always starts at the table. The channel keeps the table going.",
  },
  {
    id: "fam-cities",
    slug: "cities",
    name: "Cities / Community",
    shortName: "Cities",
    description:
      "City circles for Miami, New York, LA, Mexico City, and London — where the digital community becomes a local one.",
    longDescription:
      "Cities / Community is the local layer of Miojo TV — five city circles run by ambassadors and creators, programmed around weekend rituals, member gatherings, and city-specific brand worlds. It's the route from saved program to RSVP'd dinner.",
    accent: "teal",
    glyph: "◉",
    primaryAudience: "Local members, ambassadors, city event-goers, hospitality partners",
    primaryConversion: "Join the city circle · RSVP the gathering",
    subchannelCount: 5,
    followers: 42_300,
    featuredProgramId: "prog-cities-1",
    curatorNote: "Cities is where the platform stops being content and starts being a calendar.",
  },
  {
    id: "fam-brand-worlds",
    slug: "brand-worlds",
    name: "Brand Worlds",
    shortName: "Brands",
    description:
      "Curated channels for aligned brands — Partner Spotlight, Sponsored Routine, Brand Salon, Product Drop, Community Campaign.",
    longDescription:
      "Brand Worlds is the sponsor and partner layer — Miojo TV's container for aligned brand programming that still passes the Miojo Code. Brands rent context inside taste, not media slots inside noise.",
    accent: "gold",
    glyph: "◆",
    primaryAudience: "Partner brands, founders, sponsor decision makers, category buyers",
    primaryConversion: "Partner with Miojo · Explore the drop",
    subchannelCount: 5,
    followers: 38_700,
    featuredProgramId: "prog-brands-1",
    curatorNote:
      "Every brand inside Miojo TV passes the Miojo Code first, then enters the schedule.",
  },
  {
    id: "fam-creators",
    slug: "creators",
    name: "Creators / Experts",
    shortName: "Creators",
    description:
      "Curated creator and expert programming — rituals, expert notes, guest-curator weeks. Invited, not open.",
    longDescription:
      "Creators / Experts is the curated contributor layer — invited creators, doctors, chefs, stylists, and recovery experts who pass the Miojo Code and contribute on a rotating schedule. It is how Miojo scales programming without becoming open UGC.",
    accent: "teal",
    glyph: "◇",
    primaryAudience: "Followers of named creators and experts; community members seeking trusted voices",
    primaryConversion: "Follow the creator · Save the series",
    subchannelCount: 4,
    followers: 64_500,
    featuredProgramId: "prog-creators-1",
    curatorNote:
      "We don't accept submissions. We invite people we already trust, and the channel earns their voice an audience.",
  },
  {
    id: "fam-miojo-signal",
    slug: "miojo-signal",
    name: "Miojo Signal / Mi Ojo",
    shortName: "Miojo Signal",
    description:
      "Founder notes, brand breakdowns, trend signals, and what Miojo is watching — Ciarra's taste as programming.",
    longDescription:
      "Miojo Signal is Ciarra's editorial channel — founder notes, brand breakdowns, trend forecasts, and the ongoing record of what Miojo is watching across culture, beauty, food, fashion, and wellness. It is the platform's authorship layer.",
    accent: "cream",
    glyph: "◊",
    primaryAudience: "Investors, founders, advisors, partner brands, signal followers",
    primaryConversion: "Subscribe to the Signal · Inquire about advisory",
    subchannelCount: 4,
    followers: 23_900,
    featuredProgramId: "prog-signal-1",
    curatorNote:
      "Mi Ojo means 'my eye' — the channel is Ciarra's ongoing read on what is rising, what is fading, and what is worth your time.",
  },
]

export function getFamily(slug: string) {
  return channelFamilies.find((f) => f.slug === slug)
}
