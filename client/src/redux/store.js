import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import cartReducer from './slices/cartSlice'
import orderReducer from './slices/orderSlice'
import productReducer from './slices/productSlice'

const readStoredCart = () => {
  try {
    const stored = JSON.parse(window.localStorage.getItem('northstar_cart') || '[]')
    return Array.isArray(stored) ? stored : []
  } catch (error) {
    console.error('Could not read the saved cart:', error)
    return []
  }
}

const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    orders: orderReducer,
    products: productReducer,
  },
  preloadedState: {
    cart: { items: readStoredCart() },
  },
})

let previousCart = store.getState().cart.items
store.subscribe(() => {
  const currentCart = store.getState().cart.items
  if (currentCart !== previousCart) {
    previousCart = currentCart
    try {
      window.localStorage.setItem('northstar_cart', JSON.stringify(currentCart))
    } catch (error) {
      console.error('Could not save the cart:', error)
    }
  }
})

export default store