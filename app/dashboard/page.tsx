export const dynamic = 'force-dynamic'

import { createSupabaseServiceClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Users, PhoneCall, Mic, Phone } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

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
    completed: 'bg-green-100 text-green-700',
    'in-progress': 'bg-blue-100 text-blue-700',
    'no-answer': 'bg-yellow-100 text-yellow-700',
    failed: 'bg-red-100 text-red-700',
    queued: 'bg-gray-100 text-gray-700',
  }
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${map[status] ?? 'bg-gray-100 text-gray-700'}`}>
      {status}
    </span>
  )
}

export default async function DashboardPage() {
  const [stats, recentCalls] = await Promise.all([getStats(), getRecentCalls()])

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Overview</h1>
        <p className="text-sm text-gray-500 mt-1">Your AI companion network at a glance</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-gray-500 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" /> Companions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{stats.totalCompanions}</div>
            <div className="text-xs text-gray-500">{stats.activeCompanions} active</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-gray-500 flex items-center gap-1.5">
              <PhoneCall className="w-3.5 h-3.5" /> Calls This Week
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{stats.callsThisWeek}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-gray-500 flex items-center gap-1.5">
              <Mic className="w-3.5 h-3.5" /> Recordings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{stats.totalRecordings}</div>
          </CardContent>
        </Card>
        <Card className="bg-gray-900 text-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-gray-400">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <Link href="/dashboard/companions/new">
              <Button size="sm" variant="secondary" className="w-full text-xs">
                + New Companion
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-gray-900">Recent Calls</h2>
          <Link href="/dashboard/recordings" className="text-xs text-gray-500 hover:text-gray-700">
            View all →
          </Link>
        </div>
        <Card>
          <div className="divide-y divide-gray-100">
            {recentCalls.length === 0 ? (
              <div className="px-4 py-8 text-center text-sm text-gray-400">
                No calls yet. Create a companion to get started.
              </div>
            ) : (
              recentCalls.map(call => {
                const companion = call.companion as { name: string; recipient_name: string } | null
                return (
                  <div key={call.id} className="px-4 py-3 flex items-center gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900 truncate">
                        {companion?.name ?? 'Unknown'} → {companion?.recipient_name ?? '—'}
                      </div>
                      <div className="text-xs text-gray-500">
                        {new Date(call.created_at).toLocaleDateString('en-US', {
                          month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                        })}
                        {call.duration_seconds && ` · ${Math.round(call.duration_seconds / 60)}m`}
                      </div>
                    </div>
                    <StatusBadge status={call.status} />
                  </div>
                )
              })
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
