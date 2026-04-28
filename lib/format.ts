export function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  if (m >= 60) {
    const h = Math.floor(m / 60)
    const mm = m % 60
    return `${h}h ${mm}m`
  }
  return `${m}m ${s.toString().padStart(2, "0")}s`
}

export function formatMinutes(seconds: number) {
  const m = Math.floor(seconds / 60)
  if (m >= 60) {
    const h = Math.floor(m / 60)
    const mm = m % 60
    return mm === 0 ? `${h}h` : `${h}h ${mm}m`
  }
  return `${m}m`
}

export function compactNumber(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, "")}K`
  return n.toString()
}

export function timeFromMinuteOfDay(min: number) {
  const h24 = Math.floor(min / 60) % 24
  const m = min % 60
  const ampm = h24 >= 12 ? "PM" : "AM"
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12
  return `${h12}:${m.toString().padStart(2, "0")} ${ampm}`
}
