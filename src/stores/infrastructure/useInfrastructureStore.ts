import { create } from 'zustand'

interface InfrastructureStoreState {
  selectedInfrastructureIds: Set<number>
  toggleInfrastructure: (id: number) => void
  toggleAllInfrastructures: (ids: number[], forceState?: boolean) => void
  clearInfrastructures: () => void
}

export const useInfrastructureStore = create<InfrastructureStoreState>((set) => ({
  selectedInfrastructureIds: new Set<number>(),

  toggleInfrastructure: (id) =>
    set((state) => {
      const next = new Set(state.selectedInfrastructureIds)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return { selectedInfrastructureIds: next }
    }),

  toggleAllInfrastructures: (ids, forceState) =>
    set((state) => {
      const next = new Set(state.selectedInfrastructureIds)

      if (forceState === true) {
        ids.forEach((id) => next.add(id))
      } else if (forceState === false) {
        ids.forEach((id) => next.delete(id))
      } else {
        const allSelected = ids.every((id) => next.has(id))
        ids.forEach((id) => {
          if (allSelected) next.delete(id)
          else next.add(id)
        })
      }

      return { selectedInfrastructureIds: next }
    }),

  clearInfrastructures: () => set({ selectedInfrastructureIds: new Set() }),
}))
