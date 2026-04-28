"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/cn"

const NAV = [
  { href: "/", label: "Now" },
  { href: "/guide", label: "Guide" },
  { href: "/channels", label: "Channels" },
  { href: "/community", label: "Community" },
  { href: "/brands-creators", label: "Brands & Creators" },
  { href: "/intelligence", label: "Intelligence" },
] as const

export function TopNav() {
  const pathname = usePathname()
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[rgba(11,15,18,0.78)] border-b hairline">
      <div className="container flex items-center justify-between py-3.5">
        <Link href="/" className="flex items-center gap-3">
          <Logo />
          <div className="leading-none">
            <div className="serif-italic text-[1.25rem] leading-none">Miojo TV</div>
            <div className="text-[9px] mono uppercase tracking-[0.22em] text-white/45 mt-1">
              The Miojo World, Programmed
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href))
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-3 py-2 text-[13px] font-medium tracking-[0.005em] transition-colors",
                  active ? "text-white" : "text-white/55 hover:text-white/85",
                )}
              >
                {item.label}
                {active ? (
                  <span className="pointer-events-none absolute inset-x-3 -bottom-[14px] h-px bg-[var(--teal)]" />
                ) : null}
              </Link>
            )
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <Link
            href="/community"
            className="px-3 py-2 text-[13px] font-medium text-white/75 hover:text-white"
          >
            Join
          </Link>
          <Link
            href="/intelligence"
            className="px-3.5 py-2 rounded-pill text-[12px] font-semibold tracking-[0.04em] uppercase border border-[rgba(31,182,184,0.55)] text-[var(--teal)] hover:bg-[rgba(31,182,184,0.10)] transition-colors"
          >
            Control Room
          </Link>
        </div>
      </div>
    </header>
  )
}

function Logo() {
  return (
    <span
      className="medallion medallion-teal"
      aria-label="Miojo TV"
      style={{ width: 36, height: 36 }}
    >
      M
    </span>
  )
}
