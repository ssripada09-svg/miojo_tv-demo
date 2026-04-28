"use client"

import { useEffect, useState } from "react"

// Fixed demo "now" used for SSR + first paint to avoid hydration mismatches.
// After mount, the hook switches to the real wall-clock minute and ticks
// every 30 seconds so the guide indicator and on-air states feel alive.
export const DEMO_NOW_MINUTE = 9 * 60 + 42 // 9:42 AM

export function useNowMinute(): number {
  const [min, setMin] = useState<number>(DEMO_NOW_MINUTE)

  useEffect(() => {
    const update = () => {
      const d = new Date()
      setMin(d.getHours() * 60 + d.getMinutes())
    }
    update()
    const id = window.setInterval(update, 30_000)
    return () => window.clearInterval(id)
  }, [])

  return min
}
