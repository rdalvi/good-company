import { NextResponse } from 'next/server'
import { createSupabaseServiceClient } from '@/lib/supabase/server'
import { createOutboundCall } from '@/lib/vapi/calls'
import { computeNextCallAt } from '@/lib/scheduler'

export async function GET(req: Request) {
  // Protect with a secret header for production
  const authHeader = req.headers.get('authorization')
  if (
    process.env.CRON_SECRET &&
    authHeader !== `Bearer ${process.env.CRON_SECRET}`
  ) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = createSupabaseServiceClient()
  const now = new Date()

  // Atomically claim schedules that are due and not already dispatching
  const { data: dueSchedules } = await supabase
    .from('schedules')
    .select('*, companion:companions(id, vapi_assistant_id, vapi_phone_number_id, recipient_phone, recipient_name, status)')
    .eq('is_active', true)
    .eq('dispatching', false)
    .lte('next_call_at', now.toISOString())
    .not('next_call_at', 'is', null)

  if (!dueSchedules || dueSchedules.length === 0) {
    return NextResponse.json({ dispatched: 0 })
  }

  let dispatched = 0
  const errors: string[] = []

  for (const schedule of dueSchedules) {
    const companion = schedule.companion as Record<string, string> | null
    if (!companion || companion.status !== 'active') continue
    if (!companion.vapi_assistant_id || !companion.recipient_phone) continue

    // Lock the schedule row
    const { data: locked } = await supabase
      .from('schedules')
      .update({ dispatching: true })
      .eq('id', schedule.id)
      .eq('dispatching', false)
      .select()
      .single()

    if (!locked) continue // Another process grabbed it

    try {
      await createOutboundCall(
        companion.vapi_assistant_id,
        companion.recipient_phone,
        companion.recipient_name,
        companion.vapi_phone_number_id || undefined
      )
      dispatched++

      // Compute and set the next call time
      const next = computeNextCallAt({
        days_of_week: schedule.days_of_week,
        call_time: schedule.call_time,
        timezone: schedule.timezone,
      })

      await supabase
        .from('schedules')
        .update({
          dispatching: false,
          next_call_at: next?.toISOString() ?? null,
        })
        .eq('id', schedule.id)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      errors.push(`Schedule ${schedule.id}: ${message}`)

      await supabase
        .from('schedules')
        .update({ dispatching: false })
        .eq('id', schedule.id)
    }
  }

  return NextResponse.json({ dispatched, errors })
}
