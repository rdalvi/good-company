'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ScheduleEditor, type ScheduleValue } from '@/components/schedules/schedule-editor'
import type { Schedule } from '@/types/companion'
import { Loader2, Save } from 'lucide-react'
import { toast } from 'sonner'

interface ScheduleEditCardProps {
  companionId: string
  initialSchedule: Schedule | null
}

export function ScheduleEditCard({ companionId, initialSchedule }: ScheduleEditCardProps) {
  const [schedule, setSchedule] = useState<ScheduleValue>({
    days_of_week: initialSchedule?.days_of_week ?? [],
    call_time: initialSchedule?.call_time?.slice(0, 5) ?? '10:00',
    timezone: initialSchedule?.timezone ?? 'America/New_York',
    is_active: initialSchedule?.is_active ?? true,
  })
  const [loading, setLoading] = useState(false)

  async function save() {
    setLoading(true)
    try {
      const res = await fetch(`/api/schedules/${companionId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(schedule),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to save schedule')
      toast.success('Schedule saved!')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Call Schedule</CardTitle>
        <CardDescription>
          Configure when this companion will automatically call {' '}
          {initialSchedule ? 'the recipient' : '—no schedule set yet'}.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <ScheduleEditor value={schedule} onChange={setSchedule} />
        <button
          onClick={save}
          disabled={loading}
          className="flex items-center gap-1.5 bg-[#2C4A3E] hover:bg-[#1C3530] text-[#E8D5B0] text-sm font-medium px-5 py-2.5 rounded-full transition-colors disabled:opacity-60"
        >
          {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
          Save Schedule
        </button>
      </CardContent>
    </Card>
  )
}
