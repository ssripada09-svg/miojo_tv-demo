import { channels } from "@/data/channels"
import { schedule } from "@/data/schedule"
import { getProgram } from "@/data/programs"
import { ChannelMedallion } from "@/components/ui/ChannelMedallion"
import { timeFromMinuteOfDay } from "@/lib/format"

const HOURS = [6, 9, 12, 15, 18, 21]

export function SchedulePlannerMock() {
  // Take 6 channels for the planner mock so it stays scannable.
  const planChannels = [
    "ch-beauty-live",
    "ch-wellness-reset",
    "ch-fashion-mood",
    "ch-food-table",
    "ch-creators-rituals",
    "ch-brands-spotlight",
  ]
    .map((id) => channels.find((c) => c.id === id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c))

  const start = 6 * 60
  const end = 22 * 60
  const span = end - start
  const PX = 5.6

  return (
    <div className="surface-ink rounded-lg overflow-hidden">
      <div className="px-5 py-3 border-b hairline flex items-center justify-between">
        <div className="text-[10.5px] mono uppercase tracking-[0.18em] text-ink/55">
          Programming calendar · today
        </div>
        <div className="flex items-center gap-3 text-[10.5px] mono uppercase tracking-[0.16em] text-ink/55">
          <span><span className="inline-block w-2 h-2 rounded-full bg-[var(--clay)] mr-1.5" /> Live</span>
          <span><span className="inline-block w-2 h-2 rounded-full bg-[var(--sage)] mr-1.5" /> Approved</span>
          <span><span className="inline-block w-2 h-2 rounded-full bg-[var(--fire)] mr-1.5" /> Needs review</span>
          <span><span className="inline-block w-2 h-2 rounded-full bg-[rgba(31,42,31,0.30)] mr-1.5" /> Members</span>
        </div>
      </div>
      <div className="overflow-x-auto">
        <div style={{ minWidth: `${260 + span * PX}px` }}>
          <div
            className="grid items-center bg-[var(--cream-300)] border-b hairline text-[10.5px] mono uppercase tracking-[0.16em] text-ink/55"
            style={{ gridTemplateColumns: `260px 1fr` }}
          >
            <div className="px-4 py-3 border-r hairline">Channel</div>
            <div className="relative h-[40px]">
              {HOURS.map((h) => (
                <div
                  key={h}
                  className="absolute top-0 bottom-0 border-l hairline pl-2 pt-3"
                  style={{ left: (h * 60 - start) * PX }}
                >
                  {timeFromMinuteOfDay(h * 60)}
                </div>
              ))}
            </div>
          </div>
          {planChannels.map((channel) => {
            const items = schedule.filter(
              (s) => s.channelId === channel.id && s.endMin > start && s.startMin < end,
            )
            return (
              <div
                key={channel.id}
                className="grid border-b hairline"
                style={{ gridTemplateColumns: `260px 1fr` }}
              >
                <div className="px-4 py-3 border-r hairline flex items-center gap-3">
                  <ChannelMedallion number={channel.number} accent="teal" size="sm" />
                  <div className="text-[12.5px] font-semibold leading-tight truncate">
                    {channel.name}
                  </div>
                </div>
                <div className="relative h-[44px]">
                  {items.map((item, idx) => {
                    const program = getProgram(item.programId)
                    if (!program) return null
                    const left = (Math.max(item.startMin, start) - start) * PX
                    const width = (Math.min(item.endMin, end) - Math.max(item.startMin, start)) * PX
                    const tone =
                      item.label === "live"
                        ? "border-[rgba(156,43,40,0.45)] bg-[rgba(156,43,40,0.10)] text-[var(--clay)]"
                        : item.label === "members"
                          ? "border-[rgba(31,42,31,0.20)] bg-[rgba(31,42,31,0.04)] text-ink/75"
                          : item.label === "premiere"
                            ? "border-[rgba(197,70,46,0.45)] bg-[rgba(197,70,46,0.10)] text-[var(--fire)]"
                            : "border-[rgba(130,134,81,0.45)] bg-[rgba(130,134,81,0.10)] text-[var(--sage-deep)]"
                    return (
                      <div
                        key={idx}
                        className={`absolute top-1 bottom-1 rounded-md border px-2 text-[11px] mono uppercase tracking-[0.14em] flex items-center overflow-hidden ${tone}`}
                        style={{ left, width: Math.max(28, width) }}
                        title={program.title}
                      >
                        <span className="truncate">{program.title}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
