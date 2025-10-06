import { create } from "zustand"

export const useDessert = create((set) => ({
  desserts: {},

  removeOneDessert: (id) =>
    set((state) => {
      const { [id]: _, ...rest } = state.desserts
      return { desserts: rest }
    }),

  removeAllDesserts: () => set({ desserts: {} }),

  incrementDessert: (id) =>
    set((state) => ({
      desserts: {
        ...state.desserts,
        [id]: (state.desserts[id] || 0) + 1,
      },
    })),

  decrementDessert: (id) =>
    set((state) => {
      const current = state.desserts[id] || 0
      if (current <= 1) {
        const { [id]: _, ...rest } = state.desserts
        return { desserts: rest }
      }
      return {
        desserts: { ...state.desserts, [id]: current - 1 },
      }
    }),

  
}))
