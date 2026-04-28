import type { ConversionTarget } from "./types"

export const conversionTargets: ConversionTarget[] = [
  { id: "cta-rsvp-beauty-days", label: "RSVP · Beauty Days Spring Floor", type: "rsvp", detail: "Saturday, May 11 · Faena Forum, Miami", family: "beauty", city: "Miami", inventoryRemaining: "1,820 of 3,000", trend: "up" },
  { id: "cta-join-membership", label: "Join Miojo Membership", type: "join", detail: "Members Salon access, replays, and city-first invitations", trend: "up" },
  { id: "cta-shop-vesalia", label: "Shop · Vesalia Evening Set", type: "shop", detail: "Partner-cleared shopping link with editorial overlay", family: "beauty", trend: "up" },
  { id: "cta-shop-soriano", label: "Shop · Soriano No. 9 Atelier", type: "shop", detail: "New York atelier capsule, partner-funded segment", family: "beauty", city: "New York", trend: "flat" },
  { id: "cta-shop-cuento", label: "Shop · Cuento de Casa Capsule", type: "shop", detail: "Spring capsule with creator-closet overlay", family: "fashion", city: "London", trend: "up" },
  { id: "cta-shop-casa-lobo", label: "Shop · Casa Lobo Pepper Set", type: "shop", detail: "Seven-pepper pantry set with Pantry & Hosting tie-in", family: "food", trend: "up" },
  { id: "cta-shop-estuario", label: "Shop · Estuario Recovery", type: "shop", detail: "Pilot offer · pending Miojo Code second pass", family: "wellness", trend: "flat" },
  { id: "cta-rsvp-dinner", label: "Reserve · Casa Lobo Residency Dinner", type: "book", detail: "Members-first reservation in Roma Norte, CDMX", family: "food", city: "Mexico City", inventoryRemaining: "Members waitlist · 28", trend: "up" },
  { id: "cta-rsvp-salon", label: "RSVP · Soriano Brand Salon Live", type: "rsvp", detail: "Tuesday, May 7 · Tribeca Atelier", family: "brand-worlds", city: "New York", inventoryRemaining: "86 of 120", trend: "up" },
  { id: "cta-rsvp-london", label: "RSVP · London Tea & Trend Pop-Up", type: "rsvp", detail: "Saturday, May 25 · Marylebone", family: "cities", city: "London", inventoryRemaining: "128 of 200", trend: "flat" },
  { id: "cta-join-reset-circle", label: "Join · Soft Life Reset Circle", type: "join", detail: "Daily morning reset, Day 14 in progress", family: "wellness", trend: "up" },
  { id: "cta-join-miami", label: "Join · Miami City Circle", type: "join", detail: "Weekly Friday Five and member events", family: "cities", city: "Miami", trend: "up" },
  { id: "cta-join-cdmx", label: "Join · Mexico City Circle", type: "join", detail: "Weekend guide, residency invitations, ambassadors open", family: "cities", city: "Mexico City", trend: "up" },
  { id: "cta-save-routine", label: "Save the Routine", type: "save", detail: "Pin to your saved rituals lane", trend: "up" },
  { id: "cta-save-look", label: "Save the Look", type: "save", detail: "Pin the edit to your closet rail", family: "fashion", trend: "up" },
  { id: "cta-save-recipe", label: "Save the Recipe", type: "save", detail: "Send to Pantry — appears on Sunday host playbook", family: "food", trend: "up" },
  { id: "cta-follow-creator", label: "Follow the Creator", type: "subscribe", detail: "New programs surface in your saved rituals lane", trend: "up" },
  { id: "cta-subscribe-signal", label: "Subscribe · Mi Ojo Signal", type: "subscribe", detail: "What Miojo is watching, weekly", family: "miojo-signal", trend: "up" },
  { id: "cta-inquire-advisory", label: "Inquire · Mi Ojo Advisory", type: "inquire", detail: "Founder advisory and brand-build engagements", family: "miojo-signal", trend: "flat" },
  { id: "cta-partner-with-miojo", label: "Partner with Miojo", type: "partner", detail: "Apply to enter Brand Worlds — Miojo Code first", family: "brand-worlds", trend: "up" },
]

export function getCta(id?: string) {
  if (!id) return undefined
  return conversionTargets.find((c) => c.id === id)
}
