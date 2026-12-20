export const TOKEN_KEY = 'rookteen_access_token'
export const USER_KEY = 'rookteen_user'
export const APP_KEY = 'rookteen_seller_application'

/** Fired whenever the API tells us the session is no longer valid. */
export const UNAUTHORIZED_EVENT = 'rookteen:unauthorized'

export function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null

  try {
    return localStorage.getItem(TOKEN_KEY)
  } catch {
    return null
  }
}

export function setAuthToken(token: string) {
  try {
    localStorage.setItem(TOKEN_KEY, token)
  } catch {
    // storage unavailable
  }
}

export function clearSession() {
  try {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    localStorage.removeItem(APP_KEY)
  } catch {
    // storage unavailable
  }
}

export function emitUnauthorized() {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new Event(UNAUTHORIZED_EVENT))
}

export function isDemoSession(): boolean {
  if (typeof window === 'undefined') return false

  try {
    return JSON.parse(localStorage.getItem(USER_KEY) ?? 'null')?.isDemo === true
  } catch {
    return false
  }
}
