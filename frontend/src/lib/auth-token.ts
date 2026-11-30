export const TOKEN_KEY = 'rookteen_access_token'
export const USER_KEY = 'rookteen_user'

export function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null

  try {
    return localStorage.getItem(TOKEN_KEY)
  } catch {
    return null
  }
}

export function isDemoSession(): boolean {
  if (typeof window === 'undefined') return false

  try {
    return JSON.parse(localStorage.getItem(USER_KEY) ?? 'null')?.isDemo === true
  } catch {
    return false
  }
}
