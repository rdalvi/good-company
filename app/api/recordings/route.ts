import { NextResponse } from 'next/server'
import { createSupabaseServiceClient } from '@/lib/supabase/server'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const companionId = searchParams.get('companionId')
  const limit = Number(searchParams.get('limit') || '50')

  const supabase = createSupabaseServiceClient()

  let query = supabase
    .from('call_logs')
    .select('*, companion:companions(id, name, recipient_name)')
    .not('recording_url', 'is', null)
    .order('created_at', { ascending: false })
    .limit(limit)

  if (companionId) {
    query = query.eq('companion_id', companionId)
  }

  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}
