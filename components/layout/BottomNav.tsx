"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Tv, Compass, LayoutGrid, Users, BarChart3 } from "lucide-react"
import { cn } from "@/lib/cn"

const ITEMS = [
  { href: "/", label: "Now", icon: Tv },
  { href: "/guide", label: "Guide", icon: Compass },
  { href: "/channels", label: "Channels", icon: LayoutGrid },
  { href: "/community", label: "Community", icon: Users },
  { href: "/intelligence", label: "Intel", icon: BarChart3 },
] as const

export function BottomNav() {
  const pathname = usePathname()
  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 md:hidden border-t hairline backdrop-blur-md bg-[rgba(242,235,216,0.92)]">
      <ul className="grid grid-cols-5">
        {ITEMS.map((item) => {
          const Icon = item.icon
          const active = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href))
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] mono uppercase tracking-[0.16em]",
                  active ? "text-[var(--teal)]" : "text-ink/55",
                )}
              >
                <Icon size={18} strokeWidth={1.6} />
                <span>{item.label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
