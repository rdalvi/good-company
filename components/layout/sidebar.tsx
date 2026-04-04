'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Users, PhoneCall, Mic, Phone, LayoutDashboard } from 'lucide-react'

const nav = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/companions', label: 'Companions', icon: Users },
  { href: '/dashboard/recordings', label: 'Recordings', icon: Mic },
  { href: '/dashboard/numbers', label: 'Phone Numbers', icon: Phone },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex flex-col w-60 min-h-screen bg-[#FDFCF9] border-r border-[#E8E2D9]">
      <div className="flex items-center gap-3 px-6 py-5 border-b border-[#E8E2D9]">
        <div className="w-7 h-7 rounded-full bg-[#2C4A3E] flex items-center justify-center flex-shrink-0">
          <div className="w-2.5 h-2.5 rounded-full bg-[#E8D5B0]" />
        </div>
        <span className="font-semibold text-[#1C2B26] text-sm tracking-tight">Good Company</span>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {nav.map(({ href, label, icon: Icon }) => {
          const active = href === '/dashboard'
            ? pathname === href
            : pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                active
                  ? 'bg-[#2C4A3E] text-[#E8D5B0]'
                  : 'text-[#4A5C55] hover:bg-[#E8E2D9] hover:text-[#1C2B26]'
              )}
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          )
        })}
      </nav>

      <div className="px-4 py-4 border-t border-[#E8E2D9]">
        <div className="flex items-center gap-2 text-xs text-[#6B7B74]">
          <PhoneCall className="w-3.5 h-3.5" />
          <span>Admin Dashboard</span>
        </div>
      </div>
    </aside>
  )
}
