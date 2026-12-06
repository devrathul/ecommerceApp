import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addToCart(state, action) {
      const product = action.payload
      const productId = product._id || product.id
      if (!productId || product.stock < 1) return

      const existing = state.items.find((item) => item.product._id === productId)
      if (existing) {
        existing.quantity = Math.min(existing.quantity + 1, product.stock)
        existing.product = product
      } else {
        state.items.push({ product, quantity: 1 })
      }
    },
    setCartQuantity(state, action) {
      const { productId, quantity } = action.payload
      if (!Number.isInteger(quantity)) return
      const item = state.items.find((entry) => entry.product._id === productId)
      if (!item) return
      if (quantity < 1 || item.product.stock < 1) {
        state.items = state.items.filter((entry) => entry.product._id !== productId)
        return
      }
      item.quantity = Math.min(quantity, item.product.stock)
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((item) => item.product._id !== action.payload)
    },
    clearCart(state) {
      state.items = []
    },
  },
})

export const { addToCart, clearCart, removeFromCart, setCartQuantity } = cartSlice.actions
export default cartSlice.reducer