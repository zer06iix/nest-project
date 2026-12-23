'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  APP_KEY,
  TOKEN_KEY,
  UNAUTHORIZED_EVENT,
  USER_KEY,
  clearSession,
  getAuthToken,
  setAuthToken,
} from './auth-token'
import {
  createSellerApplication as createSellerApplicationApi,
  fetchMySellerApplication,
  type SellerApplication as ApiSellerApplication,
} from './admin-api'
import { API_URL, ApiError, apiRequest } from './http'
import type { AdminRole } from './admin-data'

export type BackendRole = 'user' | 'admin' | 'owner'
export type SellerApplicationStatus = 'pending' | 'approved' | 'rejected'

export interface User {
  id: string
  fullName: string
  email?: string
  phone: string
  role: BackendRole
  adminRole?: AdminRole
  avatar?: string
  isDemo?: boolean
}

export interface SellerApplication {
  id: string
  userId: string
  shopName: string
  websiteUrl: string
  contactPhone: string
  category: string
  productCount: string
  description: string
  status: SellerApplicationStatus
  createdAt: string
}

export type LoginResult = {
  user: User
  isSeller: boolean
}

type AuthContextValue = {
  user: User | null
  application: SellerApplication | null
  isSeller: boolean
  loading: boolean
  login: (identifier: string, password: string) => Promise<LoginResult>
  signup: (data: {
    fullName: string
    phone: string
    email?: string
    password: string
  }) => Promise<void>
  logout: () => void
  refreshSession: () => Promise<void>
  createSellerApplication: (
    data: Omit<SellerApplication, 'id' | 'userId' | 'status' | 'createdAt'>
  ) => Promise<SellerApplication>
}

const AuthContext = createContext<AuthContextValue | null>(null)

const ADMIN_SUB_ROLES: AdminRole[] = [
  'super_admin',
  'product_manager',
  'seller_manager',
  'support_manager',
  'analyst',
]
const BACKEND_ROLES: BackendRole[] = ['user', 'admin', 'owner']
const SESSION_SYNC_TIMEOUT_MS = 6000
const SYNC_THROTTLE_MS = 15000
const PENDING_POLL_MS = 60000

interface AuthResponse<T = unknown> {
  success?: boolean
  statusCode?: number
  message?: string
  data?: T
}

function normalizeBackendRole(raw: unknown): BackendRole {
  const role = String(raw ?? '').toLowerCase()
  if (role === 'admin' || role === 'owner' || role === 'user') return role
  if (ADMIN_SUB_ROLES.includes(role as AdminRole)) return 'admin'
  return 'user'
}

function mapUser(payload: unknown, fallback?: { phone?: string; id?: string }): User {
  const p = payload as Record<string, unknown> | undefined
  const backendRole = normalizeBackendRole(p?.role)
  const explicitAdminRole = String(p?.adminRole ?? p?.admin_role ?? '')
  const subRole =
    ADMIN_SUB_ROLES.find(r => r === backendRole || r === explicitAdminRole) ??
    (backendRole === 'admin' || backendRole === 'owner'
      ? ADMIN_SUB_ROLES.find(r => r === explicitAdminRole)
      : undefined)

  return {
    id: String(p?.id ?? p?.sub ?? p?.userId ?? fallback?.id ?? crypto.randomUUID()),
    fullName: String(p?.displayName ?? p?.display_name ?? p?.fullName ?? p?.name ?? 'کاربر'),
    phone: String(p?.phoneNumber ?? p?.phone_number ?? p?.phone ?? fallback?.phone ?? ''),
    email: p?.email ? String(p.email) : undefined,
    role: backendRole,
    adminRole: subRole,
    avatar: p?.avatar ? String(p.avatar) : undefined,
    isDemo: p?.is_demo === true || p?.isDemo === true,
  }
}

function mapApplication(app: ApiSellerApplication): SellerApplication {
  const status = String(app.status ?? 'pending').toLowerCase()

  return {
    id: app.id,
    userId: app.userId ?? '',
    shopName: app.shopName,
    websiteUrl: app.websiteUrl ?? '',
    contactPhone: app.contactPhone ?? '',
    category: app.category ?? '',
    productCount: app.productCount ?? '',
    description: app.description ?? '',
    status: (['pending', 'approved', 'rejected'].includes(status)
      ? status
      : 'pending') as SellerApplicationStatus,
    createdAt: app.createdAt,
  }
}

function normalizeStoredUser(raw: unknown): User | null {
  if (!raw || typeof raw !== 'object') return null
  const p = raw as Record<string, unknown>
  const role = normalizeBackendRole(p.role)
  return {
    id: String(p.id ?? ''),
    fullName: String(p.fullName ?? 'کاربر'),
    phone: String(p.phone ?? ''),
    email: p.email ? String(p.email) : undefined,
    role,
    adminRole: ADMIN_SUB_ROLES.find(r => r === p.adminRole) ?? undefined,
    avatar: p.avatar ? String(p.avatar) : undefined,
    isDemo: p.isDemo === true,
  }
}

function isStaffRole(role: BackendRole): boolean {
  return role === 'admin' || role === 'owner'
}

function deriveIsSeller(app: SellerApplication | null): boolean {
  return app?.status === 'approved'
}

function readStorage<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : null
  } catch {
    return null
  }
}

function writeStorage(key: string, value: unknown) {
  try {
    if (value === null || value === undefined) localStorage.removeItem(key)
    else localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // storage unavailable
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [application, setApplication] = useState<SellerApplication | null>(null)
  const [loading, setLoading] = useState(true)
  const userRef = useRef<User | null>(null)
  const lastSync = useRef(0)

  const applyUser = useCallback((next: User | null) => {
    userRef.current = next
    setUser(next)
    writeStorage(USER_KEY, next)
  }, [])

  const applyApplication = useCallback((next: SellerApplication | null) => {
    setApplication(next)
    writeStorage(APP_KEY, next)
  }, [])

  const resetState = useCallback(() => {
    userRef.current = null
    setUser(null)
    setApplication(null)
  }, [])

  const loadApplication = useCallback(
    async (forUser: User): Promise<SellerApplication | null> => {
      if (forUser.isDemo || isStaffRole(forUser.role)) {
        applyApplication(null)
        return null
      }
      const remote = await fetchMySellerApplication()
      const mapped = remote ? mapApplication(remote) : null
      applyApplication(mapped)
      return mapped
    },
    [applyApplication]
  )

  const refreshSession = useCallback(async () => {
    const current = userRef.current
    if (!current || current.isDemo || !getAuthToken()) return

    try {
      await loadApplication(current)
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) return
    }
  }, [loadApplication])

  useEffect(() => {
    let cancelled = false
    const storedUser = normalizeStoredUser(readStorage(USER_KEY))
    const storedApp = readStorage<SellerApplication>(APP_KEY)

    if (storedUser && storedUser.id && getAuthToken()) {
      userRef.current = storedUser
      setUser(storedUser)
      if (storedApp && (!storedApp.userId || storedApp.userId === storedUser.id)) {
        setApplication(storedApp)
      }
    } else if (storedUser || storedApp) {
      clearSession()
    }

    const timeout = new Promise<void>(resolve =>
      window.setTimeout(resolve, SESSION_SYNC_TIMEOUT_MS)
    )

    void Promise.race([refreshSession(), timeout]).finally(() => {
      lastSync.current = Date.now()
      if (!cancelled) setLoading(false)
    })

    return () => {
      cancelled = true
    }
  }, [refreshSession])

  useEffect(() => {
    const onUnauthorized = () => resetState()
    const onStorage = (event: StorageEvent) => {
      if (event.key === TOKEN_KEY && !event.newValue) resetState()
    }

    window.addEventListener(UNAUTHORIZED_EVENT, onUnauthorized)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(UNAUTHORIZED_EVENT, onUnauthorized)
      window.removeEventListener('storage', onStorage)
    }
  }, [resetState])

  const hasUser = !!user
  const applicationStatus = application?.status

  useEffect(() => {
    if (!hasUser) return

    const sync = () => {
      if (Date.now() - lastSync.current < SYNC_THROTTLE_MS) return
      lastSync.current = Date.now()
      void refreshSession()
    }
    const onVisibility = () => {
      if (document.visibilityState === 'visible') sync()
    }

    window.addEventListener('focus', sync)
    document.addEventListener('visibilitychange', onVisibility)
    const timer = applicationStatus === 'pending' ? window.setInterval(sync, PENDING_POLL_MS) : null

    return () => {
      window.removeEventListener('focus', sync)
      document.removeEventListener('visibilitychange', onVisibility)
      if (timer) window.clearInterval(timer)
    }
  }, [hasUser, applicationStatus, refreshSession])

  const login = useCallback(
    async (identifier: string, password: string): Promise<LoginResult> => {
      const json = await apiRequest<AuthResponse<{ payload?: unknown; accessToken?: string }>>(
        `${API_URL}/auth/login`,
        { method: 'POST', body: JSON.stringify({ phoneNumber: identifier, password }) },
        { skipAuth: true }
      )

      const data = json.data ?? {}
      if (!data.accessToken) {
        throw new Error('توکن احراز هویت از سرور دریافت نشد.')
      }

      const payload = mapUser(data.payload, { phone: identifier })

      setAuthToken(data.accessToken)
      applyUser(payload)
      lastSync.current = Date.now()

      let app: SellerApplication | null = null
      try {
        app = await loadApplication(payload)
      } catch {
        applyApplication(null)
      }

      return { user: payload, isSeller: deriveIsSeller(app) }
    },
    [applyUser, applyApplication, loadApplication]
  )

  const signup = useCallback(
    async (data: { fullName: string; phone: string; email?: string; password: string }) => {
      await apiRequest<AuthResponse>(
        `${API_URL}/auth/register`,
        {
          method: 'POST',
          body: JSON.stringify({
            phoneNumber: data.phone,
            displayName: data.fullName,
            password: data.password,
            ...(data.email ? { email: data.email } : {}),
          }),
        },
        { skipAuth: true }
      )

      await login(data.phone, data.password)
    },
    [login]
  )

  const logout = useCallback(() => {
    const token = getAuthToken()

    clearSession()
    resetState()

    void fetch(`${API_URL}/auth/logout`, {
      method: 'POST',
      credentials: 'include',
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    }).catch(() => {})
  }, [resetState])

  const createSellerApplication = useCallback(
    async (
      data: Omit<SellerApplication, 'id' | 'userId' | 'status' | 'createdAt'>
    ): Promise<SellerApplication> => {
      if (!userRef.current) {
        throw new Error('ابتدا باید وارد حساب کاربری شوید.')
      }

      const created = await createSellerApplicationApi({
        shopName: data.shopName,
        websiteUrl: data.websiteUrl || undefined,
        contactPhone: data.contactPhone || undefined,
        category: data.category || undefined,
        productCount: data.productCount || undefined,
        description: data.description || undefined,
      })

      const next = mapApplication(created)
      applyApplication(next)
      return next
    },
    [applyApplication]
  )

  const isSeller = deriveIsSeller(application)

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      application,
      isSeller,
      loading,
      login,
      signup,
      logout,
      refreshSession,
      createSellerApplication,
    }),
    [
      user,
      application,
      isSeller,
      loading,
      login,
      signup,
      logout,
      refreshSession,
      createSellerApplication,
    ]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useIsDemo() {
  return useAuth().user?.isDemo === true
}

export function useAuth() {
  const value = useContext(AuthContext)

  if (!value) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return value
}

export { isStaffRole, BACKEND_ROLES }
