import type { CityCommunity, InterestCircle } from "./types"

export const interestCircles: InterestCircle[] = [
  { id: "ic-soft-life", name: "Soft Life Reset", familySlug: "wellness", description: "Daily morning reset crew — breath, light movement, and one editorial note.", members: 8_420, weeklyActive: 5_310, topRitual: "morning-reset" },
  { id: "ic-get-ready", name: "Get Ready Together", familySlug: "beauty", description: "Sunday and Friday get-ready rituals from artists, founders, and the Miojo circle.", members: 6_980, weeklyActive: 4_120, topRitual: "get-ready" },
  { id: "ic-table", name: "The Table", familySlug: "food", description: "A standing dinner conversation across cities — recipes, hosts, and the menu of the month.", members: 5_240, weeklyActive: 3_180, topRitual: "cook-host" },
  { id: "ic-dress-mood", name: "Dress the Mood", familySlug: "fashion", description: "Style edits programmed by mood and weather — closet rotations, no feed.", members: 4_730, weeklyActive: 2_640, topRitual: "get-ready" },
  { id: "ic-signal-readers", name: "Mi Ojo Signal Readers", familySlug: "miojo-signal", description: "Founders, advisors, and brand operators reading what Miojo is watching weekly.", members: 2_870, weeklyActive: 1_960, topRitual: "workday-break" },
]

export const cityCommunities: CityCommunity[] = [
  {
    id: "city-mia",
    name: "Miami",
    members: 12_800,
    upcomingEvents: 4,
    topInterests: ["Beauty Days", "Movement", "Hosting"],
    ambassadorOpen: true,
    hostName: "Daniela Quesada",
    featuredEvent: {
      title: "Beauty Days · Spring Floor",
      date: "Sat, May 11 · 1:00 PM",
      venue: "Faena Forum",
      rsvps: 1_280,
    },
  },
  {
    id: "city-ny",
    name: "New York",
    members: 9_640,
    upcomingEvents: 3,
    topInterests: ["Members Salon", "Fashion", "Table"],
    ambassadorOpen: false,
    hostName: "Naima Halim",
    featuredEvent: {
      title: "Members Salon · Soriano No. 9",
      date: "Tue, May 7 · 7:30 PM",
      venue: "Tribeca Atelier",
      rsvps: 86,
    },
  },
  {
    id: "city-la",
    name: "Los Angeles",
    members: 7_920,
    upcomingEvents: 2,
    topInterests: ["Wellness", "Creator Rituals", "Hosting"],
    ambassadorOpen: true,
    hostName: "Mira Iyer",
    featuredEvent: {
      title: "Soft Life · Sunday Reset",
      date: "Sun, May 12 · 9:00 AM",
      venue: "Topanga Studio",
      rsvps: 240,
    },
  },
  {
    id: "city-cdmx",
    name: "Mexico City",
    members: 6_410,
    upcomingEvents: 5,
    topInterests: ["Fashion", "Food", "Residency"],
    ambassadorOpen: true,
    hostName: "Sandra Mejía",
    featuredEvent: {
      title: "Casa Lobo · Residency Dinner",
      date: "Fri, May 17 · 8:00 PM",
      venue: "Roma Norte",
      rsvps: 92,
    },
  },
  {
    id: "city-london",
    name: "London",
    members: 4_870,
    upcomingEvents: 2,
    topInterests: ["Fashion", "Tea & Trend", "Members Salon"],
    ambassadorOpen: true,
    hostName: "Tobi Asare",
    featuredEvent: {
      title: "Tea & Trend · Cuento de Casa Pop-Up",
      date: "Sat, May 25 · 4:00 PM",
      venue: "Marylebone",
      rsvps: 128,
    },
  },
]
