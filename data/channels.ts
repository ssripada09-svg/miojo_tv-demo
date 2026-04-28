import type { Channel } from "./types"

export const channels: Channel[] = [
  // Beauty
  { id: "ch-beauty-live", familySlug: "beauty", number: "01", name: "Beauty Days Live", description: "Live event programming, panels, and backstage flow from Beauty Days.", status: "active", type: "house", visibility: "public", followers: 84_300 },
  { id: "ch-beauty-getready", familySlug: "beauty", number: "02", name: "Get Ready", description: "Get-ready-with-me rituals from artists, founders, and the Miojo circle.", status: "active", type: "house", visibility: "public", followers: 56_100 },
  { id: "ch-beauty-rituals", familySlug: "beauty", number: "03", name: "Skin / Hair Rituals", description: "Routine programming, ingredient deep-dives, and partner education.", status: "active", type: "house", visibility: "public", followers: 41_900 },
  { id: "ch-beauty-shelf", familySlug: "beauty", number: "04", name: "Partner Beauty Shelf", description: "Curated brand shelves with editorial notes and rights-cleared product context.", status: "active", type: "partner", visibility: "public", followers: 28_700 },

  // Wellness
  { id: "ch-wellness-reset", familySlug: "wellness", number: "05", name: "Soft Life / Reset", description: "Morning reset rituals, breathwork, and slower evening wind-downs.", status: "active", type: "house", visibility: "public", followers: 47_200 },
  { id: "ch-wellness-move", familySlug: "wellness", number: "06", name: "Movement & Recovery", description: "Mobility, low-impact movement, and recovery with vetted experts.", status: "active", type: "house", visibility: "public", followers: 31_400 },
  { id: "ch-wellness-nutrition", familySlug: "wellness", number: "07", name: "Nutrition Notes", description: "Short, expert-led nutrition reads — no clinical claims, full clearance.", status: "active", type: "creator", visibility: "public", followers: 24_900 },

  // Fashion
  { id: "ch-fashion-mood", familySlug: "fashion", number: "08", name: "Dress the Mood", description: "Style edits programmed by mood, weather, and city.", status: "active", type: "house", visibility: "public", followers: 39_500 },
  { id: "ch-fashion-city", familySlug: "fashion", number: "09", name: "City Style", description: "Local style intelligence from Miami, NY, LA, Mexico City, and London.", status: "active", type: "city", visibility: "public", followers: 22_800 },
  { id: "ch-fashion-closet", familySlug: "fashion", number: "10", name: "Creator Closets", description: "Invited creators walk through the pieces they actually wear.", status: "active", type: "creator", visibility: "public", followers: 18_700 },

  // Food
  { id: "ch-food-table", familySlug: "food", number: "11", name: "Table", description: "Hosting rituals, menus, and Miojo dinner conversations.", status: "active", type: "house", visibility: "public", followers: 27_300 },
  { id: "ch-food-pantry", familySlug: "food", number: "12", name: "Pantry & Hosting", description: "Pantry programming, store-bought edits, and host playbooks.", status: "active", type: "house", visibility: "public", followers: 19_600 },

  // Cities
  { id: "ch-cities-mia", familySlug: "cities", number: "13", name: "Miami Circle", description: "City-led programming for the Miami community.", status: "active", type: "city", visibility: "public", followers: 12_800 },
  { id: "ch-cities-mex", familySlug: "cities", number: "14", name: "Mexico City Circle", description: "CDMX hosts, residencies, and weekend programming.", status: "active", type: "city", visibility: "public", followers: 9_400 },

  // Brand Worlds
  { id: "ch-brands-spotlight", familySlug: "brand-worlds", number: "15", name: "Partner Spotlight", description: "Curated brand storytelling that passes the Miojo Code.", status: "active", type: "partner", visibility: "public", followers: 16_300 },
  { id: "ch-brands-drop", familySlug: "brand-worlds", number: "16", name: "Product Drop", description: "Drops, capsule launches, and time-bound brand programming.", status: "active", type: "partner", visibility: "public", followers: 13_900 },

  // Creators
  { id: "ch-creators-rituals", familySlug: "creators", number: "17", name: "Creator Rituals", description: "Invited creators across beauty, food, wellness, and style.", status: "active", type: "creator", visibility: "public", followers: 28_400 },
  { id: "ch-creators-experts", familySlug: "creators", number: "18", name: "Expert Notes", description: "Doctors, chefs, recovery and skin specialists — short, cleared formats.", status: "active", type: "creator", visibility: "public", followers: 17_200 },

  // Miojo Signal
  { id: "ch-signal-watch", familySlug: "miojo-signal", number: "19", name: "What Miojo Is Watching", description: "Ciarra's running read on culture, brands, and rising voices.", status: "active", type: "signal", visibility: "public", followers: 14_800 },
  { id: "ch-signal-founder", familySlug: "miojo-signal", number: "20", name: "Founder Notes", description: "Founder voice, advisory thinking, and brand breakdowns.", status: "active", type: "signal", visibility: "public", followers: 9_100 },
]

export function channelsForFamily(slug: string) {
  return channels.filter((c) => c.familySlug === slug)
}

export function getChannel(id: string) {
  return channels.find((c) => c.id === id)
}
