import { addDays, setHours, setMinutes, setSeconds, parseISO, isAfter } from 'date-fns'
import { toZonedTime, fromZonedTime } from 'date-fns-tz'
import type { Schedule } from '@/types/companion'

/**
 * Compute the next UTC datetime when a call should fire based on schedule config.
 * Returns null if no days_of_week are set.
 */
export function computeNextCallAt(
  schedule: Pick<Schedule, 'days_of_week' | 'call_time' | 'timezone'>,
  after: Date = new Date()
): Date | null {
  if (!schedule.days_of_week || schedule.days_of_week.length === 0) return null

  const [hours, minutes] = schedule.call_time.split(':').map(Number)

  // Try the next 14 days to find the next scheduled day
  for (let i = 0; i <= 14; i++) {
    const candidate = addDays(after, i)
    // Convert to the schedule's local timezone to check day of week
    const localCandidate = toZonedTime(candidate, schedule.timezone)

    const dayOfWeek = localCandidate.getDay() // 0=Sun, 6=Sat
    if (!schedule.days_of_week.includes(dayOfWeek)) continue

    // Build the local datetime at the configured call time
    let localCallTime = setSeconds(setMinutes(setHours(localCandidate, hours), minutes), 0)

    // Convert back to UTC
    const utcCallTime = fromZonedTime(localCallTime, schedule.timezone)

    // Must be strictly in the future
    if (isAfter(utcCallTime, after)) {
      return utcCallTime
    }
  }

  return null
}

export const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
export const FULL_DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

export function formatScheduleSummary(schedule: Schedule): string {
  if (!schedule.days_of_week.length) return 'No schedule set'
  const days = schedule.days_of_week.sort().map(d => DAY_NAMES[d]).join(', ')
  const [h, m] = schedule.call_time.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const hour = h > 12 ? h - 12 : h === 0 ? 12 : h
  const time = `${hour}:${String(m).padStart(2, '0')} ${period}`
  return `${days} at ${time} (${schedule.timezone})`
}

export const TIMEZONES = [
  { value: 'America/New_York', label: 'Eastern (ET)' },
  { value: 'America/Chicago', label: 'Central (CT)' },
  { value: 'America/Denver', label: 'Mountain (MT)' },
  { value: 'America/Los_Angeles', label: 'Pacific (PT)' },
  { value: 'America/Anchorage', label: 'Alaska (AKT)' },
  { value: 'Pacific/Honolulu', label: 'Hawaii (HT)' },
]
