import { create } from 'zustand'
import { api } from './api'

export type Access = 'none' | 'invited' | 'paid' | 'manual'

export interface User {
  id: string
  email: string
  name: string
  role: 'student' | 'admin'
  access: Access
  /** Accès complet : cours, labos, studio entier. */
  full: boolean
  mustChangePassword: boolean
}

export interface Price { amount: number; currency: string }

/** Paiement manuel : lien Wave, RIB, contact (réglés dans l'administration). */
export interface ManualPayment { wave: string | null; bank: string | null; contact: string | null }

/** Déclaration de paiement en attente de vérification par l'école. */
export interface PendingDeclaration { reference: string; provider: 'wave' | 'virement'; amount: number; currency: string; created_at: number; note: string }

interface AccountState {
  status: 'loading' | 'ready' | 'offline'
  user: User | null
  price: Price | null
  paymentsReady: boolean
  manual: ManualPayment
  pending: PendingDeclaration | null
  refresh: () => Promise<void>
  setUser: (user: User | null) => void
  logout: () => Promise<void>
}

export const useAccount = create<AccountState>()((set, get) => ({
  status: 'loading',
  user: null,
  price: null,
  paymentsReady: false,
  manual: { wave: null, bank: null, contact: null },
  pending: null,
  refresh: async () => {
    try {
      const data = await api<{ user: User | null; price: Price | null; paymentsReady: boolean; manual: ManualPayment; pending: PendingDeclaration | null }>('/api/me')
      set({ status: 'ready', user: data.user, price: data.price, paymentsReady: data.paymentsReady, manual: data.manual, pending: data.pending })
    } catch {
      set({ status: get().user ? 'ready' : 'offline' })
    }
  },
  setUser: (user) => set({ user, status: 'ready' }),
  logout: async () => {
    await api('/api/auth/logout', { body: {} }).catch(() => undefined)
    set({ user: null })
  },
}))

/** Accès complet, lu hors de React (studio, stockage local). */
export function fullAccess() {
  return Boolean(useAccount.getState().user?.full)
}

export function formatPrice(price: Price) {
  const amount = new Intl.NumberFormat('fr-FR').format(price.amount)
  return price.currency === 'XOF' ? `${amount} FCFA` : `${amount} ${price.currency}`
}
