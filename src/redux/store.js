// store.js
import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './cartSlice'
import productsReducer from './productsSlice'

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
  },
})

let prevCart = JSON.stringify(store.getState().cart.items)

store.subscribe(() => {
  const currentCart = JSON.stringify(store.getState().cart.items)
  if (currentCart !== prevCart) {
    localStorage.setItem('cartItems', currentCart)
    prevCart = currentCart
  }
})
