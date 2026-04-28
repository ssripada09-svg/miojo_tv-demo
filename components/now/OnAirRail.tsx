"use client"

import { OnAirCard } from "@/components/cards/OnAirCard"
import { channels } from "@/data/channels"

export function OnAirRail() {
  // Pick 6–8 lead channels across the 8 families
  const featuredIds = [
    "ch-beauty-live",
    "ch-wellness-reset",
    "ch-fashion-mood",
    "ch-food-table",
    "ch-cities-mia",
    "ch-creators-rituals",
    "ch-brands-spotlight",
    "ch-signal-watch",
  ]
  const featured = featuredIds
    .map((id) => channels.find((c) => c.id === id))
    .filter(Boolean)
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {featured.map((c) => (c ? <OnAirCard key={c.id} channel={c} /> : null))}
    </div>
  )
}
