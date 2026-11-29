import type { ComponentType } from 'react'
import { Activity, CircleDollarSign, Package, ShieldCheck, TrendingUp } from 'lucide-react'

export const TONE_COLORS: Record<string, string> = {
  blue: '#5975e8',
  purple: '#9d68e9',
  orange: '#e99a59',
  green: '#36a47b',
  red: '#cb5966',
  slate: '#718096',
}

export const TONE_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  blue: Activity,
  orange: TrendingUp,
  red: CircleDollarSign,
  green: Package,
  purple: ShieldCheck,
}
