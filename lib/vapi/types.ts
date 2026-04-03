// Vapi API response types

export interface VapiAssistant {
  id: string
  name: string
  model: VapiModel
  voice: VapiVoice
  firstMessage?: string
  endCallMessage?: string
  endCallPhrases?: string[]
  recordingEnabled?: boolean
  silenceTimeoutSeconds?: number
  maxDurationSeconds?: number
  createdAt: string
  updatedAt: string
}

export interface VapiModel {
  provider: 'openai' | 'anthropic' | 'google'
  model: string
  messages?: Array<{ role: 'system' | 'user'; content: string }>
  temperature?: number
  maxTokens?: number
}

export interface VapiVoice {
  provider: '11labs' | 'playht' | 'deepgram' | 'openai'
  voiceId: string
  model?: string
  stability?: number
  similarityBoost?: number
  style?: number
  useSpeakerBoost?: boolean
  speed?: number
}

export interface VapiPhoneNumber {
  id: string
  number: string
  assistantId?: string
  name?: string
  provider: 'twilio' | 'vonage'
  createdAt: string
  updatedAt: string
}

export interface VapiCall {
  id: string
  assistantId?: string
  type: 'inboundPhoneCall' | 'outboundPhoneCall' | 'webCall'
  status: 'queued' | 'ringing' | 'in-progress' | 'forwarding' | 'ended'
  endedReason?: string
  phoneNumberId?: string
  customer?: { number: string }
  startedAt?: string
  endedAt?: string
  cost?: number
  costBreakdown?: Record<string, number>
  messages?: VapiMessage[]
  artifact?: {
    recordingUrl?: string
    transcript?: string
  }
  createdAt: string
  updatedAt: string
}

export interface VapiMessage {
  role: 'user' | 'assistant' | 'system' | 'tool' | 'tool_call_result'
  message?: string
  time?: number
  endTime?: number
  secondsFromStart?: number
}

export interface VapiListResponse<T> {
  results: T[]
  metadata?: {
    itemsPerPage: number
    currentPage: number
    totalItems: number
    totalPages: number
  }
}

export interface CreateAssistantPayload {
  name: string
  model: VapiModel
  voice: VapiVoice
  firstMessage?: string
  endCallMessage?: string
  endCallPhrases?: string[]
  recordingEnabled?: boolean
  silenceTimeoutSeconds?: number
  maxDurationSeconds?: number
}

export interface CreateOutboundCallPayload {
  assistantId: string
  customer: { number: string; name?: string }
  phoneNumberId?: string
  scheduledTime?: string // ISO8601
}

export interface BuyPhoneNumberPayload {
  provider: 'twilio' | 'vonage' | 'vapi'
  areaCode?: string
  name?: string
  assistantId?: string
}
