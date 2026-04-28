import type { PartnerBrand } from "./types"

export const partnerBrands: PartnerBrand[] = [
  {
    id: "brand-vesalia",
    name: "Vesalia Botanicals",
    category: "Skincare · Botanical",
    packageTier: "strategic_multi",
    programsContributed: 6,
    watchTime: 41_300,
    ctaClicks: 1_840,
    rsvpAttribution: 220,
    status: "active",
    miojoCode: "approved",
    blurb: "Botanical skincare line built around evening rituals. Earned the shelf on second submission.",
  },
  {
    id: "brand-soriano",
    name: "Soriano No. 9",
    category: "Beauty · Atelier",
    packageTier: "engagement_rights",
    programsContributed: 3,
    watchTime: 22_800,
    ctaClicks: 920,
    rsvpAttribution: 86,
    status: "active",
    miojoCode: "approved",
    blurb: "New York atelier line. Founders panel pulled the strongest member-RSVP of the season.",
  },
  {
    id: "brand-cuento",
    name: "Cuento de Casa",
    category: "Fashion · Capsule",
    packageTier: "test_learn",
    programsContributed: 2,
    watchTime: 9_400,
    ctaClicks: 410,
    rsvpAttribution: 128,
    status: "pilot",
    miojoCode: "pending",
    blurb: "London-based capsule house piloting a single creator-closet placement and a community campaign.",
  },
  {
    id: "brand-casa-lobo",
    name: "Casa Lobo",
    category: "Food · Residency",
    packageTier: "engagement_rights",
    programsContributed: 4,
    watchTime: 16_700,
    ctaClicks: 740,
    rsvpAttribution: 184,
    status: "active",
    miojoCode: "approved",
    blurb: "Roma Norte residency and pepper line. Casa Lobo's Miami residency drove the strongest dinner-RSVP attribution this quarter.",
  },
  {
    id: "brand-estuario",
    name: "Estuario Recovery",
    category: "Wellness · Recovery",
    packageTier: "test_learn",
    programsContributed: 1,
    watchTime: 3_100,
    ctaClicks: 120,
    rsvpAttribution: 0,
    status: "in_review",
    miojoCode: "pending",
    blurb: "Cold-plunge and recovery brand piloting one expert-overlay segment. Miojo Code: pending second clearance pass.",
  },
  {
    id: "brand-noctura",
    name: "Noctura House",
    category: "Hospitality · Stays",
    packageTier: "strategic_multi",
    programsContributed: 2,
    watchTime: 8_900,
    ctaClicks: 290,
    rsvpAttribution: 64,
    status: "pilot",
    miojoCode: "approved",
    blurb: "Hospitality group piloting a residency channel for slow stays. Beauty + wellness adjacency, Miami first.",
  },
  {
    id: "brand-canela",
    name: "Canela Studio",
    category: "Fashion · Atelier",
    packageTier: "engagement_rights",
    programsContributed: 2,
    watchTime: 6_800,
    ctaClicks: 240,
    rsvpAttribution: 32,
    status: "active",
    miojoCode: "approved",
    blurb: "CDMX atelier for soft tailoring. Closet-rail placement; no paid feed adjacency.",
  },
  {
    id: "brand-luminara",
    name: "Luminara Apothecary",
    category: "Beauty · Apothecary",
    packageTier: "flagship_category",
    programsContributed: 8,
    watchTime: 58_400,
    ctaClicks: 2_140,
    rsvpAttribution: 310,
    status: "active",
    miojoCode: "approved",
    blurb: "First flagship category partner — owns evening wind-down adjacency for the season.",
  },
]

export function packageLabel(tier: PartnerBrand["packageTier"]) {
  switch (tier) {
    case "test_learn":
      return "Test & Learn"
    case "engagement_rights":
      return "Engagement + Content Rights"
    case "strategic_multi":
      return "Strategic Multi-Touch"
    case "flagship_category":
      return "Flagship Category Partner"
  }
}
