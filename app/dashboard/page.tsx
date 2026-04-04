export const dynamic = 'force-dynamic'

import { createSupabaseServiceClient } from '@/lib/supabase/server'
import { Users, PhoneCall, Mic, ArrowRight } from 'lucide-react'
import Link from 'next/link'

async function getStats() {
  const supabase = createSupabaseServiceClient()
  const [companions, calls, recordings] = await Promise.all([
    supabase.from('companions').select('id, status', { count: 'exact' }),
    supabase.from('call_logs').select('id, status', { count: 'exact' }).gte('created_at', new Date(Date.now() - 7 * 86400000).toISOString()),
    supabase.from('call_logs').select('id', { count: 'exact' }).not('recording_url', 'is', null),
  ])
  return {
    totalCompanions: companions.count ?? 0,
    activeCompanions: companions.data?.filter((c: { status: string }) => c.status === 'active').length ?? 0,
    callsThisWeek: calls.count ?? 0,
    totalRecordings: recordings.count ?? 0,
  }
}

type RecentCall = {
  id: string
  created_at: string
  status: string
  duration_seconds: number | null
  companion: { name: string; recipient_name: string } | null
}

async function getRecentCalls(): Promise<RecentCall[]> {
  const supabase = createSupabaseServiceClient()
  const { data } = await supabase
    .from('call_logs')
    .select('*, companion:companions(name, recipient_name)')
    .order('created_at', { ascending: false })
    .limit(5)
  return (data ?? []) as RecentCall[]
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    completed: 'bg-emerald-100 text-emerald-700',
    'in-progress': 'bg-blue-100 text-blue-700',
    'no-answer': 'bg-amber-100 text-amber-700',
    failed: 'bg-red-100 text-red-700',
    queued: 'bg-[#E8E2D9] text-[#6B7B74]',
  }
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${map[status] ?? 'bg-[#E8E2D9] text-[#6B7B74]'}`}>
      {status}
    </span>
  )
}

export default async function DashboardPage() {
  const [stats, recentCalls] = await Promise.all([getStats(), getRecentCalls()])

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8">
      <div>
        <p className="text-[#8B6E4E] text-xs font-medium tracking-widest uppercase mb-1">Dashboard</p>
        <h1 className="text-2xl font-bold text-[#1C2B26] tracking-tight">Overview</h1>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Companions', icon: Users, value: stats.totalCompanions, sub: `${stats.activeCompanions} active` },
          { label: 'Calls This Week', icon: PhoneCall, value: stats.callsThisWeek, sub: 'last 7 days' },
          { label: 'Recordings', icon: Mic, value: stats.totalRecordings, sub: 'total' },
        ].map(({ label, icon: Icon, value, sub }) => (
          <div key={label} className="bg-[#FDFCF9] border border-[#E8E2D9] rounded-2xl p-5">
            <div className="flex items-center gap-1.5 text-xs font-medium text-[#6B7B74] mb-3">
              <Icon className="w-3.5 h-3.5" />
              {label}
            </div>
            <div className="text-3xl font-bold text-[#1C2B26] tracking-tight">{value}</div>
            <div className="text-xs text-[#6B7B74] mt-1">{sub}</div>
          </div>
        ))}
        <div className="bg-[#2C4A3E] rounded-2xl p-5 flex flex-col justify-between">
          <p className="text-xs font-medium text-[#A8C4B8]">Quick action</p>
          <Link
            href="/dashboard/companions/new"
            className="flex items-center justify-between gap-2 bg-[#E8D5B0] hover:bg-[#dcc89e] text-[#1C2B26] text-xs font-semibold px-3 py-2.5 rounded-xl transition-colors mt-4"
          >
            + New Companion
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-[#1C2B26]">Recent Calls</h2>
          <Link href="/dashboard/recordings" className="text-xs text-[#6B7B74] hover:text-[#1C2B26] transition-colors">
            View all →
          </Link>
        </div>
        <div className="bg-[#FDFCF9] border border-[#E8E2D9] rounded-2xl overflow-hidden">
          {recentCalls.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-[#6B7B74]">
              No calls yet. Create a companion to get started.
            </div>
          ) : (
            <div className="divide-y divide-[#E8E2D9]">
              {recentCalls.map(call => (
                <div key={call.id} className="px-5 py-3.5 flex items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-[#1C2B26] truncate">
                      {call.companion?.name ?? 'Unknown'} → {call.companion?.recipient_name ?? '—'}
                    </div>
                    <div className="text-xs text-[#6B7B74] mt-0.5">
                      {new Date(call.created_at).toLocaleDateString('en-US', {
                        month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                      })}
                      {call.duration_seconds && ` · ${Math.round(call.duration_seconds / 60)}m`}
                    </div>
                  </div>
                  <StatusBadge status={call.status} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
