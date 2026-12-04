import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { PcSlot } from '../data/pcParts'

interface PcState {
  /** Chosen part id per slot. */
  build: Partial<Record<PcSlot, string>>
  /** Selected build adjustment ids. */
  extras: string[]
  toggleExtra: (id: string) => void
  choose: (slot: PcSlot, partId: string) => void
  clear: (slot?: PcSlot) => void
}

/** The PC Builder selection, saved on this device. */
export const usePcStore = create<PcState>()(
  persist(
    (set) => ({
      build: {},
      extras: [],
      toggleExtra: (id) =>
        set((s) => ({ extras: s.extras.includes(id) ? s.extras.filter((x) => x !== id) : [...s.extras, id] })),
      choose: (slot, partId) =>
        set((s) => ({ build: { ...s.build, [slot]: s.build[slot] === partId ? undefined : partId } })),
      clear: (slot) =>
        set((s) => {
          if (!slot) return { build: {}, extras: [] }
          const next = { ...s.build }
          delete next[slot]
          return { build: next }
        }),
    }),
    { name: 'nexora-pc-build', storage: createJSONStorage(() => localStorage) },
  ),
)
