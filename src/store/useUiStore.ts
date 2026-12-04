import { create } from 'zustand'

interface UiState {
  cartOpen: boolean
  toast: string | null
  openCart: () => void
  closeCart: () => void
  showToast: (message: string) => void
}

let toastTimer: ReturnType<typeof setTimeout> | undefined

/** Transient UI state (not persisted). */
export const useUiStore = create<UiState>()((set) => ({
  cartOpen: false,
  toast: null,
  openCart: () => set({ cartOpen: true }),
  closeCart: () => set({ cartOpen: false }),
  showToast: (message) => {
    if (toastTimer) clearTimeout(toastTimer)
    set({ toast: message })
    toastTimer = setTimeout(() => set({ toast: null }), 2200)
  },
}))
