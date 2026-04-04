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

  const section = (icon: React.ReactNode, title: string, description: string, content: React.ReactNode) => (
    <div className="bg-[#FDFCF9] border border-[#E8E2D9] rounded-2xl overflow-hidden">
      <div className="px-6 py-4 border-b border-[#E8E2D9] flex items-center gap-2">
        <div className="text-[#2C4A3E]">{icon}</div>
        <div>
          <div className="text-sm font-semibold text-[#1C2B26]">{title}</div>
          <div className="text-xs text-[#6B7B74]">{description}</div>
        </div>
      </div>
      <div className="px-6 py-5">{content}</div>
    </div>
  )

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-5">
      {section(
        <User className="w-4 h-4" />,
        'Companion Identity',
        "Set the AI companion's name and persona",
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="name" className="text-[#1C2B26] text-xs font-medium">Companion name <span className="text-red-400">*</span></Label>
            <Input id="name" placeholder="Dorothy" value={form.name} onChange={e => update('name', e.target.value)} />
            <p className="text-xs text-[#6B7B74]">The AI's persona name (e.g., Dorothy, Margaret)</p>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="voice" className="text-[#1C2B26] text-xs font-medium">Voice</Label>
            <Select value={form.voice_id} onValueChange={v => v && update('voice_id', v)}>
              <SelectTrigger id="voice"><SelectValue /></SelectTrigger>
              <SelectContent>
                {VOICE_OPTIONS.map(v => <SelectItem key={v.id} value={v.id}>{v.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>
      )}

      {section(
        <Phone className="w-4 h-4" />,
        'Recipient Details',
        'The person this companion will call',
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="recipient_name" className="text-[#1C2B26] text-xs font-medium">Recipient name <span className="text-red-400">*</span></Label>
              <Input id="recipient_name" placeholder="Grandma Rose" value={form.recipient_name} onChange={e => update('recipient_name', e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="recipient_phone" className="text-[#1C2B26] text-xs font-medium">Phone number <span className="text-red-400">*</span></Label>
              <Input id="recipient_phone" placeholder="4155551234" value={form.recipient_phone} onChange={e => update('recipient_phone', e.target.value)} />
            </div>
          </div>
        </div>
      )}

      {section(
        <Calendar className="w-4 h-4" />,
        'Call Schedule',
        'When should this companion call? (optional — can be set later)',
        <ScheduleEditor value={schedule} onChange={setSchedule} />
      )}

      <div className="flex gap-3 pt-1">
        <button
          type="button"
          onClick={() => router.back()}
          className="px-5 py-2.5 rounded-full border border-[#E8E2D9] text-sm font-medium text-[#4A5C55] hover:bg-[#E8E2D9] transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-1.5 bg-[#2C4A3E] hover:bg-[#1C3530] text-[#E8D5B0] text-sm font-medium px-6 py-2.5 rounded-full transition-colors disabled:opacity-60"
        >
          {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
          Create Companion
        </button>
      </div>
    </form>
  )
}
