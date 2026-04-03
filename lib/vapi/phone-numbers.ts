import { vapiClient } from './client'
import type { VapiPhoneNumber, BuyPhoneNumberPayload } from './types'

export async function provisionPhoneNumber(
  _areaCode?: string,
  assistantId?: string,
  name?: string
): Promise<VapiPhoneNumber> {
  const payload: BuyPhoneNumberPayload = {
    provider: 'vapi',
    name,
    assistantId,
  }
  return vapiClient.post<VapiPhoneNumber>('/phone-number', payload)
}

export async function listPhoneNumbers(): Promise<VapiPhoneNumber[]> {
  const data = await vapiClient.get<VapiPhoneNumber[]>('/phone-number')
  return Array.isArray(data) ? data : []
}

export async function getPhoneNumber(id: string): Promise<VapiPhoneNumber> {
  return vapiClient.get<VapiPhoneNumber>(`/phone-number/${id}`)
}

export async function assignAssistantToNumber(
  phoneNumberId: string,
  assistantId: string
): Promise<VapiPhoneNumber> {
  return vapiClient.patch<VapiPhoneNumber>(`/phone-number/${phoneNumberId}`, {
    assistantId,
  })
}

export async function releasePhoneNumber(id: string): Promise<void> {
  return vapiClient.delete<void>(`/phone-number/${id}`)
}
