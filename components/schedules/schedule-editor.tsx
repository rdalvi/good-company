'use client'

import { useState } from 'react'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { cn } from '@/lib/utils'
import { TIMEZONES, DAY_NAMES } from '@/lib/scheduler'

export interface ScheduleValue {
  days_of_week: number[]
  call_time: string
  timezone: string
  is_active: boolean
}

interface ScheduleEditorProps {
  value?: ScheduleValue
  onChange: (value: ScheduleValue) => void
}

function generateTimeOptions() {
  const options: { value: string; label: string }[] = []
  for (let h = 7; h <= 21; h++) {
    for (const m of [0, 30]) {
      const value = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
      const period = h >= 12 ? 'PM' : 'AM'
      const hour = h > 12 ? h - 12 : h === 0 ? 12 : h
      const label = `${hour}:${String(m).padStart(2, '0')} ${period}`
      options.push({ value, label })
    }
  }
  return options
}

const TIME_OPTIONS = generateTimeOptions()

export function ScheduleEditor({ value, onChange }: ScheduleEditorProps) {
  const [days, setDays] = useState<number[]>(value?.days_of_week ?? [])
  const [time, setTime] = useState(value?.call_time?.slice(0, 5) ?? '10:00')
  const [timezone, setTimezone] = useState(value?.timezone ?? 'America/New_York')

  function toggleDay(day: number) {
    const next = days.includes(day) ? days.filter(d => d !== day) : [...days, day]
    setDays(next)
    onChange({ days_of_week: next, call_time: time, timezone, is_active: true })
  }

  function handleTimeChange(val: string | null) {
    if (!val) return
    setTime(val)
    onChange({ days_of_week: days, call_time: val, timezone, is_active: true })
  }

  function handleTimezoneChange(val: string | null) {
    if (!val) return
    setTimezone(val)
    onChange({ days_of_week: days, call_time: time, timezone: val, is_active: true })
  }

  return (
    <div className="space-y-4">
      <div>
        <Label className="text-xs font-medium text-gray-600 mb-2 block">Days of the week</Label>
        <div className="flex gap-1.5">
          {DAY_NAMES.map((name, i) => (
            <button
              key={i}
              type="button"
              onClick={() => toggleDay(i)}
              className={cn(
                'w-9 h-9 rounded-full text-xs font-medium transition-colors border',
                days.includes(i)
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-white text-gray-600 border-gray-300 hover:border-gray-400'
              )}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <div className="flex-1">
          <Label className="text-xs font-medium text-gray-600 mb-1.5 block">Call time</Label>
          <Select value={time} onValueChange={handleTimeChange}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TIME_OPTIONS.map(({ value: v, label }) => (
                <SelectItem key={v} value={v}>{label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex-1">
          <Label className="text-xs font-medium text-gray-600 mb-1.5 block">Timezone</Label>
          <Select value={timezone} onValueChange={handleTimezoneChange}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TIMEZONES.map(({ value: v, label }) => (
                <SelectItem key={v} value={v}>{label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )
}
