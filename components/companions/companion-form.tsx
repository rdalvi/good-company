'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { ScheduleEditor, type ScheduleValue } from '@/components/schedules/schedule-editor'
import { VOICE_OPTIONS } from '@/lib/vapi/assistants'
import { Loader2, User, Phone, Calendar, Mic } from 'lucide-react'
import { toast } from 'sonner'

export function CompanionForm() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<{
    name: string
    recipient_name: string
    recipient_phone: string
    voice_id: string
    area_code: string
  }>({
    name: '',
    recipient_name: '',
    recipient_phone: '',
    voice_id: '21m00Tcm4TlvDq8ikWAM',
    area_code: '415',
  })
  const [schedule, setSchedule] = useState<ScheduleValue>({
    days_of_week: [],
    call_time: '10:00',
    timezone: 'America/New_York',
    is_active: true,
  })

  function update(key: keyof typeof form, value: string) {
    setForm(f => ({ ...f, [key]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name || !form.recipient_name || !form.recipient_phone) {
      toast.error('Please fill in all required fields')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/companions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          schedule: schedule.days_of_week.length > 0 ? schedule : undefined,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to create companion')

      toast.success(`${form.name} has been created successfully!`)
      router.push('/dashboard/companions')
      router.refresh()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <User className="w-4 h-4" />
            Companion Identity
          </CardTitle>
          <CardDescription>Set the AI companion's name and persona</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Companion name <span className="text-red-500">*</span></Label>
              <Input
                id="name"
                placeholder="Dorothy"
                value={form.name}
                onChange={e => update('name', e.target.value)}
              />
              <p className="text-xs text-gray-500">The AI's persona name (e.g., Dorothy, Margaret)</p>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="voice">Voice</Label>
              <Select value={form.voice_id} onValueChange={v => v && update('voice_id', v)}>
                <SelectTrigger id="voice">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {VOICE_OPTIONS.map(v => (
                    <SelectItem key={v.id} value={v.id}>{v.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Phone className="w-4 h-4" />
            Recipient Details
          </CardTitle>
          <CardDescription>The elderly person this companion will call</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="recipient_name">Recipient name <span className="text-red-500">*</span></Label>
              <Input
                id="recipient_name"
                placeholder="Grandma Rose"
                value={form.recipient_name}
                onChange={e => update('recipient_name', e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="recipient_phone">Phone number <span className="text-red-500">*</span></Label>
              <Input
                id="recipient_phone"
                placeholder="+1 (555) 000-0000"
                value={form.recipient_phone}
                onChange={e => update('recipient_phone', e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="area_code">Preferred area code for companion's number</Label>
            <Input
              id="area_code"
              placeholder="415"
              value={form.area_code}
              onChange={e => update('area_code', e.target.value)}
              className="w-28"
              maxLength={3}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Calendar className="w-4 h-4" />
            Call Schedule
          </CardTitle>
          <CardDescription>When should this companion call? (optional — can be set later)</CardDescription>
        </CardHeader>
        <CardContent>
          <ScheduleEditor value={schedule} onChange={setSchedule} />
        </CardContent>
      </Card>

      <div className="flex gap-3">
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Cancel
        </Button>
        <Button type="submit" disabled={loading} className="gap-1.5">
          {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
          Create Companion
        </Button>
      </div>
    </form>
  )
}
