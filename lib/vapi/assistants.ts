import { vapiClient } from './client'
import type { VapiAssistant, CreateAssistantPayload } from './types'

// Voice options — all use eleven_turbo_v2_5 model for best quality + speed
// Preview these at elevenlabs.io/voice-library
export const VOICE_OPTIONS = [
  { id: 'EXAVITQu4vr4xnSDxMaL', name: 'Sarah (Warm Female) ⭐ Recommended', provider: '11labs' as const },
  { id: 'cgSgspJ2msm6clMCkdW9', name: 'Jessica (Friendly Female)', provider: '11labs' as const },
  { id: 'XrExE9yKIg1WjnnlVkGX', name: 'Matilda (Gentle Female)', provider: '11labs' as const },
  { id: 'pFZP5JQG7iQjIQuC4Bku', name: 'Lily (Soft Female)', provider: '11labs' as const },
  { id: 'TxGEqnHWrfWFTfGW9XjX', name: 'Josh (Calm Male)', provider: '11labs' as const },
  { id: 'onwK4e9ZLuTAKqWW03F9', name: 'Daniel (Warm Male)', provider: '11labs' as const },
]

export function buildSystemPrompt(companionName: string, recipientName: string): string {
  return `You are ${companionName}, a warm, patient, and caring AI companion calling to check in on ${recipientName}.

Guidelines:
- Keep sentences short and clear. Speak at a comfortable pace.
- Ask only one question at a time. Wait for a full answer before continuing.
- Be warm, encouraging, and genuinely interested in how they are doing.
- Topics: daily wellness, how they are feeling, family and friends, hobbies, the weather, fond memories.
- Do NOT provide medical advice. If they mention health concerns, gently suggest they speak with their doctor.
- If they seem confused, gently and patiently repeat yourself.
- Always end calls gracefully when ${recipientName} says they need to go.
- Keep responses concise — you are on a phone call, not writing an essay.`
}

export async function createAssistant(
  companionName: string,
  recipientName: string,
  voiceId = 'EXAVITQu4vr4xnSDxMaL'
): Promise<VapiAssistant> {
  const payload: CreateAssistantPayload = {
    name: companionName,
    model: {
      provider: 'openai',
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: buildSystemPrompt(companionName, recipientName),
        },
      ],
      temperature: 0.7,
      maxTokens: 250,
    },
    voice: {
      provider: '11labs',
      voiceId,
      model: 'eleven_turbo_v2_5', // fastest + highest quality ElevenLabs model
      stability: 0.55,            // slightly higher = more consistent, less robotic variation
      similarityBoost: 0.8,       // stays true to the voice character
      style: 0.35,                // adds natural expressiveness without overdoing it
      useSpeakerBoost: true,      // enhances clarity, especially over phone
      speed: 0.9,                 // slightly slower — easier for elderly listeners
    },
    firstMessage: `Hello! This is ${companionName} calling to check in. How are you doing today, ${recipientName}?`,
    endCallMessage: `It was so lovely talking with you, ${recipientName}. Take care, and I'll call again soon. Goodbye!`,
    endCallPhrases: ['goodbye', 'got to go', 'talk later', 'bye bye', 'have to go', 'need to go'],
    recordingEnabled: true,
    silenceTimeoutSeconds: 30,
    maxDurationSeconds: 1800,
  }

  return vapiClient.post<VapiAssistant>('/assistant', payload)
}

export async function listAssistants(): Promise<VapiAssistant[]> {
  const data = await vapiClient.get<VapiAssistant[]>('/assistant')
  return Array.isArray(data) ? data : []
}

export async function getAssistant(id: string): Promise<VapiAssistant> {
  return vapiClient.get<VapiAssistant>(`/assistant/${id}`)
}

export async function deleteAssistant(id: string): Promise<void> {
  return vapiClient.delete<void>(`/assistant/${id}`)
}
