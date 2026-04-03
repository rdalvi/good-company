import { NextResponse } from 'next/server'
import { createSupabaseServiceClient } from '@/lib/supabase/server'

// Map Vapi call status to our status
function mapCallStatus(vapiStatus: string, endedReason?: string): string {
  if (vapiStatus === 'ended') {
    if (endedReason === 'customer-did-not-answer' || endedReason === 'no-answer') return 'no-answer'
    if (endedReason?.includes('error') || endedReason?.includes('failed')) return 'failed'
    return 'completed'
  }
  if (vapiStatus === 'in-progress') return 'in-progress'
  return 'queued'
}

export async function POST(req: Request) {
  // Verify webhook secret
  const secret = req.headers.get('x-vapi-secret')
  if (process.env.VAPI_WEBHOOK_SECRET && secret !== process.env.VAPI_WEBHOOK_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let payload: Record<string, unknown>
  try {
    payload = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const event = payload.message as Record<string, unknown>
  if (!event) return NextResponse.json({ received: true })

  const type = event.type as string
  const call = event.call as Record<string, unknown> | undefined

  if (!call?.id) return NextResponse.json({ received: true })

  const supabase = createSupabaseServiceClient()
  const callId = call.id as string

  // Find companion by vapi_assistant_id
  const assistantId = call.assistantId as string | undefined
  let companionId: string | null = null

  if (assistantId) {
    const { data } = await supabase
      .from('companions')
      .select('id')
      .eq('vapi_assistant_id', assistantId)
      .single()
    companionId = data?.id ?? null
  }

  if (type === 'call-start') {
    await supabase.from('call_logs').upsert({
      vapi_call_id: callId,
      companion_id: companionId,
      direction: call.type === 'inboundPhoneCall' ? 'inbound' : 'outbound',
      status: 'in-progress',
      started_at: new Date().toISOString(),
    }, { onConflict: 'vapi_call_id' })
  }

  if (type === 'call-end') {
    const artifact = call.artifact as Record<string, unknown> | undefined
    const startedAt = call.startedAt as string | undefined
    const endedAt = call.endedAt as string | undefined
    const endedReason = call.endedReason as string | undefined

    let durationSeconds: number | null = null
    if (startedAt && endedAt) {
      durationSeconds = Math.round(
        (new Date(endedAt).getTime() - new Date(startedAt).getTime()) / 1000
      )
    }

    await supabase.from('call_logs').upsert({
      vapi_call_id: callId,
      companion_id: companionId,
      direction: call.type === 'inboundPhoneCall' ? 'inbound' : 'outbound',
      status: mapCallStatus(call.status as string, endedReason),
      duration_seconds: durationSeconds,
      recording_url: artifact?.recordingUrl as string ?? null,
      transcript: artifact?.transcript as string ?? null,
      started_at: startedAt ?? null,
      ended_at: endedAt ?? null,
    }, { onConflict: 'vapi_call_id' })
  }

  return NextResponse.json({ received: true })
}
