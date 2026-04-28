import type { Ritual } from "@/data/types"

export const ritualLabels: Record<Ritual, string> = {
  "morning-reset": "Morning Reset",
  "get-ready": "Get Ready",
  "workday-break": "Workday Break",
  "cook-host": "Cook / Host",
  "evening-wind-down": "Evening Wind Down",
  "live-salon": "Live Salon",
  "weekend-city-guide": "Weekend City Guide",
}

export const ritualOrder: Ritual[] = [
  "morning-reset",
  "get-ready",
  "workday-break",
  "cook-host",
  "evening-wind-down",
  "live-salon",
  "weekend-city-guide",
]

export function ritualForMinute(min: number): Ritual {
  if (min < 6 * 60) return "evening-wind-down"
  if (min < 9 * 60) return "morning-reset"
  if (min < 11 * 60) return "get-ready"
  if (min < 14 * 60) return "workday-break"
  if (min < 17 * 60) return "cook-host"
  if (min < 20 * 60) return "evening-wind-down"
  return "live-salon"
}
