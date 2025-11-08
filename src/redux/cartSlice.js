import { createSlice } from '@reduxjs/toolkit'

// Загрузка из localStorage
let initialItems = []
try {
  const savedCart = localStorage.getItem('cartItems')
  initialItems = savedCart ? JSON.parse(savedCart) : []
} catch (e) {
  console.error('Ошибка чтения cartItems из localStorage:', e)
}

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: initialItems,
  },
  reducers: {
    addToCart: (state, action) => {
      const existing = state.items.find((item) => item.id === action.payload.id)
      if (existing) {
        existing.quantity += action.payload.quantity
      } else {
        state.items.push({ ...action.payload })
      }
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
    increaseQuantity: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload)
      if (item) item.quantity += 1
    },
    decreaseQuantity: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload)
      if (item && item.quantity > 1) item.quantity -= 1
    },
    clearCart: (state) => {
      state.items = []
    },
  },
})

export const selectCartItems = (state) => state.cart.items

export const selectCartItemCount = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0)

export const selectCartTotalPrice = (state) =>
  state.cart.items.reduce(
    (sum, item) => sum + (item.discont_price || item.price) * item.quantity,
    0
  )

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = cartSlice.actions

export default cartSlice.reducer
