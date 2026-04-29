import type { AnalyticsSeriesPoint, AudienceCluster } from "./types"

export const watchTimeSeries: AnalyticsSeriesPoint[] = [
  { label: "M", watchTime: 18_400, saves: 920, rsvps: 110, ctaClicks: 410 },
  { label: "T", watchTime: 22_100, saves: 1_120, rsvps: 142, ctaClicks: 520 },
  { label: "W", watchTime: 24_800, saves: 1_310, rsvps: 168, ctaClicks: 610 },
  { label: "T", watchTime: 26_300, saves: 1_490, rsvps: 184, ctaClicks: 700 },
  { label: "F", watchTime: 31_900, saves: 1_840, rsvps: 246, ctaClicks: 920 },
  { label: "S", watchTime: 38_400, saves: 2_310, rsvps: 318, ctaClicks: 1_180 },
  { label: "S", watchTime: 35_700, saves: 2_140, rsvps: 286, ctaClicks: 1_040 },
]

export const familyShare = [
  { family: "Beauty", value: 28, fill: "#9C2B28" },     // clay
  { family: "Wellness", value: 22, fill: "#828651" },   // sage
  { family: "Food", value: 14, fill: "#C5462E" },       // fire
  { family: "Fashion", value: 12, fill: "#D9A88E" },    // peach
  { family: "Cities", value: 9, fill: "#6A6E2F" },      // sage strong
  { family: "Brands", value: 7, fill: "#7E2320" },      // clay strong
  { family: "Creators", value: 5, fill: "#C9947A" },    // peach strong
  { family: "Signal", value: 3, fill: "#1B2820" },      // forest
]

export const cityHeat = [
  { city: "Miami", weeklyActive: 4_120, attribution: 38 },
  { city: "Mexico City", weeklyActive: 2_840, attribution: 22 },
  { city: "New York", weeklyActive: 2_530, attribution: 17 },
  { city: "Los Angeles", weeklyActive: 1_910, attribution: 14 },
  { city: "London", weeklyActive: 1_240, attribution: 9 },
]

export const audienceClusters: AudienceCluster[] = [
  {
    id: "cl-beauty-days-faithful",
    name: "Beauty Days Faithful",
    size: 9_400,
    growth: 0.18,
    signature: ["RSVP-led", "Save get-ready", "Partner CTA-tolerant"],
    topFamily: "beauty",
    topCity: "Miami",
  },
  {
    id: "cl-soft-life-builders",
    name: "Soft Life Builders",
    size: 7_180,
    growth: 0.24,
    signature: ["Morning reset", "Sleep stack", "Movement crossover"],
    topFamily: "wellness",
  },
  {
    id: "cl-cdmx-table",
    name: "CDMX Table",
    size: 3_910,
    growth: 0.31,
    signature: ["Residency RSVP", "Pantry saves", "City circle joiners"],
    topFamily: "food",
    topCity: "Mexico City",
  },
  {
    id: "cl-closet-rotators",
    name: "Closet Rotators",
    size: 4_640,
    growth: 0.12,
    signature: ["Save the look", "Creator follow", "Capsule shoppers"],
    topFamily: "fashion",
  },
  {
    id: "cl-signal-readers",
    name: "Mi Ojo Signal Readers",
    size: 2_870,
    growth: 0.09,
    signature: ["Subscribe Signal", "Founder Notes saves", "Advisory inquiries"],
    topFamily: "miojo-signal",
  },
  {
    id: "cl-london-curious",
    name: "London Curious",
    size: 1_640,
    growth: 0.21,
    signature: ["Tea & Trend RSVP", "Closet of Tobi saves", "Capsule clicks"],
    topFamily: "cities",
    topCity: "London",
  },
]
