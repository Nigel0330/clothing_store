import { create } from "zustand"

const useCartStore = create((set, get) => ({
  items:      [],
  isOpen:     false,

  openCart:  () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

  addItem: (product, size) => {
    const items   = get().items
    const key     = product.id + "-" + size
    const existing = items.find((i) => i.key === key)

    if (existing) {
      set({
        items: items.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + 1 } : i
        ),
        isOpen: true,
      })
    } else {
      set({
        items: [
          ...items,
          {
            key,
            id:       product.id,
            name:     product.name,
            price:    product.price,
            image:    product.image,
            size,
            quantity: 1,
          },
        ],
        isOpen: true,
      })
    }
  },

  removeItem: (key) => {
    set((state) => ({
      items: state.items.filter((i) => i.key !== key),
    }))
  },

  updateQuantity: (key, quantity) => {
    if (quantity < 1) {
      set((state) => ({ items: state.items.filter((i) => i.key !== key) }))
      return
    }
    set((state) => ({
      items: state.items.map((i) =>
        i.key === key ? { ...i, quantity } : i
      ),
    }))
  },

  clearCart: () => set({ items: [] }),

  getTotal: () => {
    return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  },

  getCount: () => {
    return get().items.reduce((sum, item) => sum + item.quantity, 0)
  },
}))

export default useCartStore
