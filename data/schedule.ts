import type { ScheduleItem } from "./types"

// Minutes-of-day-based schedule for the demo "today". The current minute
// is computed at render time and intersected with these blocks to find now/next.
//
// Each channel has at least 4 schedule blocks across morning/afternoon/evening,
// so the guide grid feels alive at any time of day.

export const schedule: ScheduleItem[] = [
  // ── Beauty Days Live (ch-beauty-live)
  { channelId: "ch-beauty-live", programId: "prog-beauty-1", startMin: 9 * 60, endMin: 10 * 60 + 32, label: "live" },
  { channelId: "ch-beauty-live", programId: "prog-beauty-5", startMin: 10 * 60 + 32, endMin: 11 * 60, label: "loop" },
  { channelId: "ch-beauty-live", programId: "prog-beauty-1", startMin: 11 * 60, endMin: 12 * 60 + 32, label: "live" },
  { channelId: "ch-beauty-live", programId: "prog-beauty-8", startMin: 19 * 60, endMin: 20 * 60 + 14, label: "members" },
  { channelId: "ch-beauty-live", programId: "prog-beauty-1", startMin: 20 * 60 + 14, endMin: 21 * 60 + 46, label: "premiere" },

  // ── Get Ready (ch-beauty-getready)
  { channelId: "ch-beauty-getready", programId: "prog-beauty-2", startMin: 7 * 60, endMin: 7 * 60 + 26, label: "loop" },
  { channelId: "ch-beauty-getready", programId: "prog-beauty-2", startMin: 8 * 60, endMin: 8 * 60 + 26, label: "loop" },
  { channelId: "ch-beauty-getready", programId: "prog-beauty-6", startMin: 9 * 60 + 30, endMin: 9 * 60 + 52, label: "loop" },
  { channelId: "ch-beauty-getready", programId: "prog-beauty-2", startMin: 17 * 60, endMin: 17 * 60 + 26, label: "loop" },
  { channelId: "ch-beauty-getready", programId: "prog-beauty-6", startMin: 18 * 60, endMin: 18 * 60 + 22, label: "loop" },

  // ── Skin / Hair Rituals (ch-beauty-rituals)
  { channelId: "ch-beauty-rituals", programId: "prog-beauty-3", startMin: 8 * 60, endMin: 8 * 60 + 14, label: "scheduled" },
  { channelId: "ch-beauty-rituals", programId: "prog-beauty-7", startMin: 19 * 60 + 30, endMin: 19 * 60 + 41, label: "partner" },
  { channelId: "ch-beauty-rituals", programId: "prog-beauty-3", startMin: 20 * 60, endMin: 20 * 60 + 14, label: "premiere" },
  { channelId: "ch-beauty-rituals", programId: "prog-beauty-6", startMin: 21 * 60, endMin: 21 * 60 + 22, label: "loop" },

  // ── Partner Beauty Shelf (ch-beauty-shelf)
  { channelId: "ch-beauty-shelf", programId: "prog-beauty-4", startMin: 12 * 60, endMin: 12 * 60 + 58, label: "partner" },
  { channelId: "ch-beauty-shelf", programId: "prog-beauty-7", startMin: 13 * 60, endMin: 13 * 60 + 11, label: "partner" },
  { channelId: "ch-beauty-shelf", programId: "prog-beauty-4", startMin: 18 * 60 + 30, endMin: 19 * 60 + 28, label: "partner" },

  // ── Soft Life / Reset (ch-wellness-reset)
  { channelId: "ch-wellness-reset", programId: "prog-wellness-1", startMin: 6 * 60 + 30, endMin: 6 * 60 + 42, label: "live" },
  { channelId: "ch-wellness-reset", programId: "prog-wellness-1", startMin: 7 * 60 + 30, endMin: 7 * 60 + 42, label: "live" },
  { channelId: "ch-wellness-reset", programId: "prog-wellness-2", startMin: 13 * 60, endMin: 13 * 60 + 6, label: "loop" },
  { channelId: "ch-wellness-reset", programId: "prog-wellness-4", startMin: 21 * 60, endMin: 21 * 60 + 8, label: "loop" },
  { channelId: "ch-wellness-reset", programId: "prog-wellness-6", startMin: 17 * 60, endMin: 17 * 60 + 32, label: "scheduled" },

  // ── Movement & Recovery (ch-wellness-move)
  { channelId: "ch-wellness-move", programId: "prog-wellness-3", startMin: 7 * 60, endMin: 7 * 60 + 20, label: "scheduled" },
  { channelId: "ch-wellness-move", programId: "prog-wellness-7", startMin: 12 * 60 + 30, endMin: 12 * 60 + 43, label: "partner" },
  { channelId: "ch-wellness-move", programId: "prog-wellness-3", startMin: 18 * 60, endMin: 18 * 60 + 20, label: "loop" },

  // ── Nutrition Notes (ch-wellness-nutrition)
  { channelId: "ch-wellness-nutrition", programId: "prog-wellness-5", startMin: 8 * 60 + 30, endMin: 8 * 60 + 39, label: "scheduled" },
  { channelId: "ch-wellness-nutrition", programId: "prog-wellness-5", startMin: 13 * 60 + 30, endMin: 13 * 60 + 39, label: "loop" },
  { channelId: "ch-wellness-nutrition", programId: "prog-wellness-5", startMin: 19 * 60, endMin: 19 * 60 + 9, label: "loop" },

  // ── Dress the Mood (ch-fashion-mood)
  { channelId: "ch-fashion-mood", programId: "prog-fashion-1", startMin: 8 * 60, endMin: 8 * 60 + 14, label: "loop" },
  { channelId: "ch-fashion-mood", programId: "prog-fashion-4", startMin: 12 * 60, endMin: 12 * 60 + 9, label: "loop" },
  { channelId: "ch-fashion-mood", programId: "prog-fashion-1", startMin: 17 * 60 + 30, endMin: 17 * 60 + 44, label: "loop" },
  { channelId: "ch-fashion-mood", programId: "prog-fashion-4", startMin: 19 * 60, endMin: 19 * 60 + 9, label: "loop" },

  // ── City Style (ch-fashion-city)
  { channelId: "ch-fashion-city", programId: "prog-fashion-2", startMin: 10 * 60, endMin: 10 * 60 + 18, label: "scheduled" },
  { channelId: "ch-fashion-city", programId: "prog-fashion-2", startMin: 16 * 60, endMin: 16 * 60 + 18, label: "loop" },

  // ── Creator Closets (ch-fashion-closet)
  { channelId: "ch-fashion-closet", programId: "prog-fashion-3", startMin: 10 * 60, endMin: 10 * 60 + 24, label: "premiere" },
  { channelId: "ch-fashion-closet", programId: "prog-fashion-5", startMin: 14 * 60, endMin: 14 * 60 + 16, label: "partner" },
  { channelId: "ch-fashion-closet", programId: "prog-fashion-3", startMin: 20 * 60, endMin: 20 * 60 + 24, label: "loop" },

  // ── Table (ch-food-table)
  { channelId: "ch-food-table", programId: "prog-food-1", startMin: 12 * 60 + 30, endMin: 13 * 60 + 18, label: "loop" },
  { channelId: "ch-food-table", programId: "prog-food-3", startMin: 18 * 60, endMin: 18 * 60 + 40, label: "scheduled" },
  { channelId: "ch-food-table", programId: "prog-food-5", startMin: 20 * 60, endMin: 20 * 60 + 18, label: "partner" },

  // ── Pantry & Hosting (ch-food-pantry)
  { channelId: "ch-food-pantry", programId: "prog-food-2", startMin: 10 * 60, endMin: 10 * 60 + 7, label: "loop" },
  { channelId: "ch-food-pantry", programId: "prog-food-4", startMin: 11 * 60, endMin: 11 * 60 + 22, label: "scheduled" },
  { channelId: "ch-food-pantry", programId: "prog-food-2", startMin: 17 * 60, endMin: 17 * 60 + 7, label: "loop" },

  // ── Miami Circle (ch-cities-mia)
  { channelId: "ch-cities-mia", programId: "prog-cities-1", startMin: 8 * 60, endMin: 8 * 60 + 5, label: "loop" },
  { channelId: "ch-cities-mia", programId: "prog-cities-3", startMin: 19 * 60, endMin: 20 * 60 + 4, label: "members" },
  { channelId: "ch-cities-mia", programId: "prog-cities-4", startMin: 21 * 60, endMin: 21 * 60 + 36, label: "partner" },

  // ── Mexico City Circle (ch-cities-mex)
  { channelId: "ch-cities-mex", programId: "prog-cities-2", startMin: 9 * 60 + 30, endMin: 9 * 60 + 39, label: "scheduled" },
  { channelId: "ch-cities-mex", programId: "prog-cities-2", startMin: 17 * 60 + 30, endMin: 17 * 60 + 39, label: "loop" },

  // ── Partner Spotlight (ch-brands-spotlight)
  { channelId: "ch-brands-spotlight", programId: "prog-brands-1", startMin: 11 * 60, endMin: 11 * 60 + 28, label: "partner" },
  { channelId: "ch-brands-spotlight", programId: "prog-brands-3", startMin: 19 * 60 + 30, endMin: 20 * 60 + 30, label: "premiere" },
  { channelId: "ch-brands-spotlight", programId: "prog-brands-1", startMin: 21 * 60, endMin: 21 * 60 + 28, label: "partner" },

  // ── Product Drop (ch-brands-drop)
  { channelId: "ch-brands-drop", programId: "prog-brands-2", startMin: 12 * 60, endMin: 12 * 60 + 11, label: "partner" },
  { channelId: "ch-brands-drop", programId: "prog-brands-4", startMin: 14 * 60, endMin: 14 * 60 + 14, label: "partner" },
  { channelId: "ch-brands-drop", programId: "prog-brands-2", startMin: 19 * 60, endMin: 19 * 60 + 11, label: "partner" },

  // ── Creator Rituals (ch-creators-rituals)
  { channelId: "ch-creators-rituals", programId: "prog-creators-1", startMin: 7 * 60 + 30, endMin: 8 * 60 + 8, label: "loop" },
  { channelId: "ch-creators-rituals", programId: "prog-creators-3", startMin: 15 * 60, endMin: 20 * 60, label: "premiere" },

  // ── Expert Notes (ch-creators-experts)
  { channelId: "ch-creators-experts", programId: "prog-creators-2", startMin: 9 * 60, endMin: 9 * 60 + 8, label: "scheduled" },
  { channelId: "ch-creators-experts", programId: "prog-creators-2", startMin: 18 * 60 + 30, endMin: 18 * 60 + 38, label: "loop" },

  // ── What Miojo Is Watching (ch-signal-watch)
  { channelId: "ch-signal-watch", programId: "prog-signal-1", startMin: 8 * 60, endMin: 8 * 60 + 11, label: "loop" },
  { channelId: "ch-signal-watch", programId: "prog-signal-3", startMin: 11 * 60 + 30, endMin: 11 * 60 + 43, label: "premiere" },
  { channelId: "ch-signal-watch", programId: "prog-signal-1", startMin: 18 * 60, endMin: 18 * 60 + 11, label: "loop" },

  // ── Founder Notes (ch-signal-founder)
  { channelId: "ch-signal-founder", programId: "prog-signal-2", startMin: 9 * 60 + 30, endMin: 9 * 60 + 46, label: "scheduled" },
  { channelId: "ch-signal-founder", programId: "prog-signal-2", startMin: 20 * 60, endMin: 20 * 60 + 16, label: "loop" },
]

export function nowPlaying(channelId: string, currentMin: number) {
  return schedule.find(
    (s) => s.channelId === channelId && currentMin >= s.startMin && currentMin < s.endMin,
  )
}

export function nextOn(channelId: string, currentMin: number) {
  return schedule
    .filter((s) => s.channelId === channelId && s.startMin > currentMin)
    .sort((a, b) => a.startMin - b.startMin)[0]
}

export function scheduleForChannel(channelId: string) {
  return schedule.filter((s) => s.channelId === channelId).sort((a, b) => a.startMin - b.startMin)
}
