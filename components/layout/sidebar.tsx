'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Users, PhoneCall, Mic, Phone, LayoutDashboard, Heart } from 'lucide-react'

const nav = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/companions', label: 'Companions', icon: Users },
  { href: '/dashboard/recordings', label: 'Recordings', icon: Mic },
  { href: '/dashboard/numbers', label: 'Phone Numbers', icon: Phone },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex flex-col w-60 min-h-screen bg-white border-r border-gray-200">
      <div className="flex items-center gap-2 px-6 py-5 border-b border-gray-200">
        <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
        <span className="font-semibold text-gray-900 text-sm">Companion AI</span>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {nav.map(({ href, label, icon: Icon }) => {
          const active = href === '/dashboard'
            ? pathname === href
            : pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                active
                  ? 'bg-gray-100 text-gray-900'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              )}
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          )
        })}
      </nav>
      <div className="px-4 py-4 border-t border-gray-200">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <PhoneCall className="w-3.5 h-3.5" />
          <span>Senior Voice AI</span>
        </div>
      </div>
    </aside>
  )
}
