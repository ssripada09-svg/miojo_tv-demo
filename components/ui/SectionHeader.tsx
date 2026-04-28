import Link from "next/link"
import { Eyebrow } from "./Eyebrow"

export function SectionHeader({
  num,
  eyebrow,
  title,
  lede,
  href,
  hrefLabel,
}: {
  num?: string
  eyebrow: string
  title: string
  lede?: string
  href?: string
  hrefLabel?: string
}) {
  return (
    <div className="flex items-end justify-between gap-6 mb-5">
      <div>
        <Eyebrow num={num}>{eyebrow}</Eyebrow>
        <h2 className="h2 mt-2.5 max-w-[28ch]">{title}</h2>
        {lede ? <p className="lede mt-2 max-w-[60ch]">{lede}</p> : null}
      </div>
      {href ? (
        <Link
          href={href}
          className="hidden md:inline-flex items-center gap-2 text-[12px] mono uppercase tracking-[0.16em] text-white/65 hover:text-white"
        >
          {hrefLabel ?? "View all"}
          <span aria-hidden>→</span>
        </Link>
      ) : null}
    </div>
  )
}
