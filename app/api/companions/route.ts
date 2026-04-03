import { NextResponse } from 'next/server'
import { createSupabaseServiceClient } from '@/lib/supabase/server'
import { createAssistant } from '@/lib/vapi/assistants'
import { provisionPhoneNumber } from '@/lib/vapi/phone-numbers'
import { deleteAssistant } from '@/lib/vapi/assistants'
import { releasePhoneNumber } from '@/lib/vapi/phone-numbers'
import { computeNextCallAt } from '@/lib/scheduler'
import { z } from 'zod'

const CreateCompanionSchema = z.object({
  name: z.string().min(1),
  recipient_name: z.string().min(1),
  recipient_phone: z.string().min(10),
  voice_id: z.string().optional(),
  area_code: z.string().optional(),
  schedule: z.object({
    days_of_week: z.array(z.number().min(0).max(6)),
    call_time: z.string().regex(/^\d{2}:\d{2}(:\d{2})?$/),
    timezone: z.string(),
    is_active: z.boolean().optional().default(true),
  }).optional(),
})

export async function GET() {
  const supabase = createSupabaseServiceClient()
  const { data, error } = await supabase
    .from('companions')
    .select('*, schedule:schedules(*)')
    .order('created_at', { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}

export async function POST(req: Request) {
  const body = await req.json()
  const parsed = CreateCompanionSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  const { name, recipient_name, recipient_phone, voice_id, area_code, schedule } = parsed.data
  const supabase = createSupabaseServiceClient()

  let vapiAssistant = null
  let vapiPhoneNumber = null

  try {
    // 1. Create Vapi assistant
    vapiAssistant = await createAssistant(name, recipient_name, voice_id)

    // 2. Provision a phone number and assign to assistant
    vapiPhoneNumber = await provisionPhoneNumber(area_code, vapiAssistant.id, `${name} - ${recipient_name}`)

    // 3. Insert into Supabase
    const { data: companion, error: companionError } = await supabase
      .from('companions')
      .insert({
        vapi_assistant_id: vapiAssistant.id,
        vapi_phone_number_id: vapiPhoneNumber.id,
        phone_number: vapiPhoneNumber.number,
        name,
        recipient_name,
        recipient_phone,
        voice_id: voice_id || '21m00Tcm4TlvDq8ikWAM',
        status: 'active',
      })
      .select()
      .single()

    if (companionError) throw new Error(companionError.message)

    // 4. Insert schedule if provided
    if (schedule && companion) {
      const nextCallAt = computeNextCallAt({
        days_of_week: schedule.days_of_week,
        call_time: schedule.call_time.length === 5 ? schedule.call_time + ':00' : schedule.call_time,
        timezone: schedule.timezone,
      })

      await supabase.from('schedules').insert({
        companion_id: companion.id,
        days_of_week: schedule.days_of_week,
        call_time: schedule.call_time,
        timezone: schedule.timezone,
        is_active: schedule.is_active ?? true,
        next_call_at: nextCallAt?.toISOString() ?? null,
      })
    }

    const { data: full } = await supabase
      .from('companions')
      .select('*, schedule:schedules(*)')
      .eq('id', companion.id)
      .single()

    return NextResponse.json(full, { status: 201 })
  } catch (err) {
    // Rollback Vapi resources on failure
    if (vapiPhoneNumber) await releasePhoneNumber(vapiPhoneNumber.id).catch(() => {})
    if (vapiAssistant) await deleteAssistant(vapiAssistant.id).catch(() => {})
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
