import { NextResponse } from 'next/server'
import { listPhoneNumbers } from '@/lib/vapi/phone-numbers'

export async function GET() {
  try {
    const numbers = await listPhoneNumbers()
    return NextResponse.json(numbers)
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to fetch phone numbers'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
