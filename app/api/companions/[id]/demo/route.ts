import { NextResponse } from 'next/server'
import { createSupabaseServiceClient } from '@/lib/supabase/server'
import { createOutboundCall } from '@/lib/vapi/calls'
import { listPhoneNumbers } from '@/lib/vapi/phone-numbers'
import { z } from 'zod'

// Normalize any US number to E.164 (+1XXXXXXXXXX)
function toE164(raw: string): string {
  const digits = raw.replace(/\D/g, '')
  if (digits.length === 10) return `+1${digits}`
  if (digits.length === 11 && digits.startsWith('1')) return `+${digits}`
  return `+${digits}`
}

const DemoSchema = z.object({
  phone_number: z.string().min(7),
})

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await req.json()
  const parsed = DemoSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  const supabase = createSupabaseServiceClient()
  const { data: companion, error } = await supabase
    .from('companions')
    .select('vapi_assistant_id, vapi_phone_number_id, name, recipient_name')
    .eq('id', id)
    .single()

  if (error || !companion) {
    return NextResponse.json({ error: 'Companion not found' }, { status: 404 })
  }

  try {
    const customerPhone = toE164(parsed.data.phone_number)

    // Find a phone number that has an actual PSTN number to call from
    // Vapi-provider numbers without a `number` field can't make outbound calls
    const allNumbers = await listPhoneNumbers()
    const workingNumber = allNumbers.find(n => n.number)
    const phoneNumberId = workingNumber?.id || companion.vapi_phone_number_id || undefined

    const call = await createOutboundCall(
      companion.vapi_assistant_id,
      customerPhone,
      'Admin Demo',
      phoneNumberId
    )

    // Log the demo call
    await supabase.from('call_logs').insert({
      companion_id: id,
      vapi_call_id: call.id,
      direction: 'outbound',
      status: 'queued',
    })

    return NextResponse.json({ call_id: call.id, status: call.status })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to initiate call'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
