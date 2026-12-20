import { clearSession, emitUnauthorized, getAuthToken, setAuthToken } from './auth-token'

export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000/api/v1'

export class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

let refreshInFlight: Promise<string | null> | null = null

/**
 * Assumes the backend exposes `POST /auth/refresh` which uses the httpOnly refresh cookie
 * and returns `{ data: { accessToken } }`. If the endpoint does not exist the call simply
 * fails and the session is closed on the first 401.
 */

function refreshAccessToken(): Promise<string | null> {
  if (!refreshInFlight) {
    refreshInFlight = (async () => {
      try {
        const res = await fetch(`${API_URL}/auth/refresh`, {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
        })
        if (!res.ok) return null
        const json = (await res.json().catch(() => null)) as {
          data?: { accessToken?: string }
        } | null
        const token = json?.data?.accessToken
        if (!token) return null
        setAuthToken(token)
        return token
      } catch {
        return null
      }
    })().finally(() => {
      refreshInFlight = null
    })
  }
  return refreshInFlight
}

function send(input: string, init: RequestInit | undefined, token: string | null) {
  return fetch(input, {
    ...init,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init?.headers ?? {}),
    },
  })
}

async function toApiError(res: Response): Promise<ApiError> {
  const body = (await res.json().catch(() => ({}))) as Record<string, unknown>
  const raw = body?.message ?? body?.error ?? res.statusText
  const message = Array.isArray(raw)
    ? raw.join('، ')
    : typeof raw === 'string'
      ? raw
      : res.statusText
  return new ApiError(message || 'خطای ناشناخته', res.status)
}

export async function apiRequest<T>(
  input: string,
  init?: RequestInit,
  options: { skipAuth?: boolean } = {}
): Promise<T> {
  const token = options.skipAuth ? null : getAuthToken()
  let res = await send(input, init, token)

  if (res.status === 401 && token && !options.skipAuth) {
    const fresh = await refreshAccessToken()
    if (fresh) res = await send(input, init, fresh)

    if (!fresh || res.status === 401) {
      clearSession()
      emitUnauthorized()
    }
  }

  if (!res.ok) throw await toApiError(res)

  const text = await res.text()
  return (text ? JSON.parse(text) : undefined) as T
}
