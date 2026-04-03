export interface Companion {
  id: string
  vapi_assistant_id: string
  vapi_phone_number_id: string | null
  phone_number: string | null
  name: string
  recipient_name: string | null
  recipient_phone: string | null
  voice_id: string | null
  status: 'active' | 'inactive'
  created_at: string
  updated_at: string
  schedule?: Schedule | null
}

export interface Schedule {
  id: string
  companion_id: string
  days_of_week: number[] // 0=Sun, 1=Mon, ... 6=Sat
  call_time: string      // HH:MM:SS
  timezone: string
  is_active: boolean
  next_call_at: string | null
  created_at: string
}

export interface CallLog {
  id: string
  companion_id: string
  vapi_call_id: string
  direction: 'inbound' | 'outbound'
  status: 'queued' | 'in-progress' | 'completed' | 'no-answer' | 'failed'
  duration_seconds: number | null
  recording_url: string | null
  transcript: string | null
  started_at: string | null
  ended_at: string | null
  created_at: string
}

export type CreateCompanionInput = {
  name: string
  recipient_name: string
  recipient_phone: string
  voice_id?: string
  schedule?: Omit<Schedule, 'id' | 'companion_id' | 'next_call_at' | 'created_at'>
}
