export const dynamic = 'force-dynamic'

import { createSupabaseServiceClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { DemoCallDialog } from '@/components/companions/demo-call-dialog'
import { ScheduleEditCard } from '@/components/companions/schedule-edit-card'
import { AudioPlayer } from '@/components/recordings/audio-player'
import { formatScheduleSummary } from '@/lib/scheduler'
import type { Companion, CallLog } from '@/types/companion'
import Link from 'next/link'
import { ChevronLeft, Phone, Calendar, Mic } from 'lucide-react'

export default async function CompanionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = createSupabaseServiceClient()

  const [{ data: companion }, { data: calls }] = await Promise.all([
    supabase
      .from('companions')
      .select('*, schedule:schedules(*)')
      .eq('id', id)
      .single(),
    supabase
      .from('call_logs')
      .select('*')
      .eq('companion_id', id)
      .order('created_at', { ascending: false })
      .limit(50),
  ])

  if (!companion) notFound()

  const c = companion as Companion
  const scheduleArr = Array.isArray(c.schedule) ? c.schedule : c.schedule ? [c.schedule] : []
  const schedule = scheduleArr[0] ?? null
  const callLogs = (calls ?? []) as CallLog[]
  const recordings = callLogs.filter(cl => cl.recording_url)

  function formatDuration(secs: number | null) {
    if (!secs) return '—'
    const m = Math.floor(secs / 60)
    const s = secs % 60
    return `${m}m ${s}s`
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

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      <div>
        <Link
          href="/dashboard/companions"
          className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-3"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          All companions
        </Link>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-100 to-orange-100 flex items-center justify-center text-xl font-semibold text-rose-700">
            {c.name[0]}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-semibold text-gray-900">{c.name}</h1>
              <Badge variant={c.status === 'active' ? 'default' : 'secondary'}>
                {c.status}
              </Badge>
            </div>
            <p className="text-sm text-gray-500">Calling {c.recipient_name}</p>
          </div>
          <div className="ml-auto">
            <DemoCallDialog companionId={c.id} companionName={c.name} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-1">
            <CardTitle className="text-xs font-medium text-gray-500 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5" /> Phone Number
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="font-mono text-sm">{c.phone_number ?? '—'}</div>
            <div className="text-xs text-gray-400 mt-0.5">Companion's number</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-1">
            <CardTitle className="text-xs font-medium text-gray-500 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5" /> Recipient
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="font-mono text-sm">{c.recipient_phone ?? '—'}</div>
            <div className="text-xs text-gray-400 mt-0.5">{c.recipient_name}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-1">
            <CardTitle className="text-xs font-medium text-gray-500 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" /> Schedule
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm">
              {schedule ? formatScheduleSummary(schedule) : 'Not scheduled'}
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="calls">
        <TabsList>
          <TabsTrigger value="calls">Call History ({callLogs.length})</TabsTrigger>
          <TabsTrigger value="recordings">Recordings ({recordings.length})</TabsTrigger>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
        </TabsList>

        <TabsContent value="calls" className="mt-4">
          <Card>
            <div className="divide-y divide-gray-100">
              {callLogs.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-gray-400">No calls yet</div>
              ) : (
                callLogs.map(call => (
                  <div key={call.id} className="px-4 py-3 flex items-center gap-4">
                    <div className="flex-1">
                      <div className="text-sm text-gray-900">
                        {new Date(call.created_at).toLocaleDateString('en-US', {
                          weekday: 'short', month: 'short', day: 'numeric',
                          hour: '2-digit', minute: '2-digit'
                        })}
                      </div>
                      <div className="text-xs text-gray-500">
                        {call.direction} · {formatDuration(call.duration_seconds)}
                      </div>
                    </div>
                    <StatusBadge status={call.status} />
                    {call.recording_url && (
                      <AudioPlayer url={call.recording_url} duration={call.duration_seconds} />
                    )}
                  </div>
                ))
              )}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="recordings" className="mt-4">
          <Card>
            <div className="divide-y divide-gray-100">
              {recordings.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-gray-400">No recordings yet</div>
              ) : (
                recordings.map(call => (
                  <div key={call.id} className="px-4 py-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-medium text-gray-900">
                        {new Date(call.created_at).toLocaleDateString('en-US', {
                          weekday: 'long', month: 'long', day: 'numeric',
                          hour: '2-digit', minute: '2-digit'
                        })}
                      </div>
                      <span className="text-xs text-gray-500">{formatDuration(call.duration_seconds)}</span>
                    </div>
                    <AudioPlayer url={call.recording_url!} duration={call.duration_seconds} />
                    {call.transcript && (
                      <details className="text-xs text-gray-600">
                        <summary className="cursor-pointer text-gray-400 hover:text-gray-600">
                          View transcript
                        </summary>
                        <div className="mt-2 p-3 bg-gray-50 rounded whitespace-pre-wrap leading-relaxed">
                          {call.transcript}
                        </div>
                      </details>
                    )}
                  </div>
                ))
              )}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="schedule" className="mt-4">
          <ScheduleEditCard companionId={c.id} initialSchedule={schedule} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
