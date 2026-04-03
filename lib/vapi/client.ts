const VAPI_BASE_URL = 'https://api.vapi.ai'

class VapiError extends Error {
  constructor(
    public status: number,
    message: string,
    public body?: unknown
  ) {
    super(message)
    this.name = 'VapiError'
  }
}

async function vapiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const apiKey = process.env.VAPI_API_KEY
  if (!apiKey) throw new Error('VAPI_API_KEY is not set')

  const url = `${VAPI_BASE_URL}${path}`
  const res = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })

  if (!res.ok) {
    let body: unknown
    try { body = await res.json() } catch { body = await res.text() }
    throw new VapiError(res.status, `Vapi API error ${res.status}: ${path}`, body)
  }

  // 204 No Content
  if (res.status === 204) return undefined as T

  return res.json() as Promise<T>
}

export const vapiClient = {
  get<T>(path: string) {
    return vapiRequest<T>(path)
  },
  post<T>(path: string, body: unknown) {
    return vapiRequest<T>(path, { method: 'POST', body: JSON.stringify(body) })
  },
  patch<T>(path: string, body: unknown) {
    return vapiRequest<T>(path, { method: 'PATCH', body: JSON.stringify(body) })
  },
  delete<T>(path: string) {
    return vapiRequest<T>(path, { method: 'DELETE' })
  },
}
