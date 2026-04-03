import { vapiClient } from './client'
import type { VapiCall, CreateOutboundCallPayload } from './types'

export async function createOutboundCall(
  assistantId: string,
  customerPhone: string,
  customerName?: string,
  phoneNumberId?: string,
  scheduledTime?: string
): Promise<VapiCall> {
  const payload: CreateOutboundCallPayload = {
    assistantId,
    customer: { number: customerPhone, name: customerName },
    phoneNumberId,
    scheduledTime,
  }
  return vapiClient.post<VapiCall>('/call', payload)
}

export async function listCalls(params?: {
  assistantId?: string
  limit?: number
  createdAtGt?: string
}): Promise<VapiCall[]> {
  const query = new URLSearchParams()
  if (params?.assistantId) query.set('assistantId', params.assistantId)
  if (params?.limit) query.set('limit', String(params.limit))
  if (params?.createdAtGt) query.set('createdAtGt', params.createdAtGt)

  const qs = query.toString()
  const data = await vapiClient.get<VapiCall[]>(`/call${qs ? `?${qs}` : ''}`)
  return Array.isArray(data) ? data : []
}

export async function getCall(id: string): Promise<VapiCall> {
  return vapiClient.get<VapiCall>(`/call/${id}`)
}
