import { NextResponse } from 'next/server'
import { createSupabaseServiceClient } from '@/lib/supabase/server'
import { deleteAssistant } from '@/lib/vapi/assistants'
import { releasePhoneNumber } from '@/lib/vapi/phone-numbers'
import { z } from 'zod'

const UpdateSchema = z.object({
  name: z.string().min(1).optional(),
  recipient_name: z.string().min(1).optional(),
  recipient_phone: z.string().optional(),
  status: z.enum(['active', 'inactive']).optional(),
})

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = createSupabaseServiceClient()
  const { data, error } = await supabase
    .from('companions')
    .select('*, schedule:schedules(*)')
    .eq('id', id)
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 404 })
  return NextResponse.json(data)
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await req.json()
  const parsed = UpdateSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  const supabase = createSupabaseServiceClient()
  const { data, error } = await supabase
    .from('companions')
    .update(parsed.data)
    .eq('id', id)
    .select('*, schedule:schedules(*)')
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = createSupabaseServiceClient()

  const { data: companion, error } = await supabase
    .from('companions')
    .select('vapi_assistant_id, vapi_phone_number_id')
    .eq('id', id)
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 404 })

  // Clean up Vapi resources
  if (companion.vapi_phone_number_id) {
    await releasePhoneNumber(companion.vapi_phone_number_id).catch(() => {})
  }
  if (companion.vapi_assistant_id) {
    await deleteAssistant(companion.vapi_assistant_id).catch(() => {})
  }

  await supabase.from('companions').delete().eq('id', id)

  return NextResponse.json({ success: true })
}
