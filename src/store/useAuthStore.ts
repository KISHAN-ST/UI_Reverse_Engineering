import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

/**
 * Demo-only sign-in (no backend). One published demo account is accepted; the password is
 * checked in memory and never stored — only the signed-in user's name and email persist.
 */
export const DEMO_USER = { name: 'Arjun', email: 'arjun@example.com', password: 'User@123' }

interface AuthState {
  user: { name: string; email: string } | null
  signIn: (email: string, password: string) => boolean
  signOut: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      signIn: (email, password) => {
        const ok = email.trim().toLowerCase() === DEMO_USER.email && password === DEMO_USER.password
        if (ok) set({ user: { name: DEMO_USER.name, email: DEMO_USER.email } })
        return ok
      },
      signOut: () => set({ user: null }),
    }),
    { name: 'nexora-auth', storage: createJSONStorage(() => localStorage) },
  ),
)
