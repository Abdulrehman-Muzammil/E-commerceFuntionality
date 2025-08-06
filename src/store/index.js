import productsReducer from './productsReducer'
import cartReducer from './cartReducer'
import wishListReducer from './wishListReducer'
import { configureStore } from '@reduxjs/toolkit'
import { apiMiddleware } from '../Middleware/apiMiddleware'
import { func } from '../Middleware/func'

export const store = configureStore({reducer:{
  products: productsReducer,
  cartItems: cartReducer,
  wishList: wishListReducer,
},
// middleware: (getDefaultMiddleware) => [...getDefaultMiddleware(),apiMiddleware] 
})