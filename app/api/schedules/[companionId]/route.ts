import { NextResponse } from 'next/server'
import { createSupabaseServiceClient } from '@/lib/supabase/server'
import { computeNextCallAt } from '@/lib/scheduler'
import { z } from 'zod'

const ScheduleSchema = z.object({
  days_of_week: z.array(z.number().min(0).max(6)),
  call_time: z.string().regex(/^\d{2}:\d{2}(:\d{2})?$/),
  timezone: z.string(),
  is_active: z.boolean().optional().default(true),
})

export async function GET(_: Request, { params }: { params: Promise<{ companionId: string }> }) {
  const { companionId } = await params
  const supabase = createSupabaseServiceClient()
  const { data, error } = await supabase
    .from('schedules')
    .select('*')
    .eq('companion_id', companionId)
    .single()

  if (error) return NextResponse.json(null)
  return NextResponse.json(data)
}

export async function PUT(req: Request, { params }: { params: Promise<{ companionId: string }> }) {
  const { companionId } = await params
  const body = await req.json()
  const parsed = ScheduleSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  const supabase = createSupabaseServiceClient()
  const callTime = parsed.data.call_time.length === 5
    ? parsed.data.call_time + ':00'
    : parsed.data.call_time

  const nextCallAt = computeNextCallAt({
    days_of_week: parsed.data.days_of_week,
    call_time: callTime,
    timezone: parsed.data.timezone,
  })

  // Upsert the schedule
  const { data, error } = await supabase
    .from('schedules')
    .upsert({
      companion_id: companionId,
      days_of_week: parsed.data.days_of_week,
      call_time: callTime,
      timezone: parsed.data.timezone,
      is_active: parsed.data.is_active ?? true,
      next_call_at: nextCallAt?.toISOString() ?? null,
      dispatching: false,
    }, { onConflict: 'companion_id' })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}

export async function DELETE(_: Request, { params }: { params: Promise<{ companionId: string }> }) {
  const { companionId } = await params
  const supabase = createSupabaseServiceClient()
  await supabase.from('schedules').delete().eq('companion_id', companionId)
  return NextResponse.json({ success: true })
}
