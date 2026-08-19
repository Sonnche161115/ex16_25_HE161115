import { configureStore } from '@reduxjs/toolkit';
import productReducer from './productSlice';
import cartReducer from './cartSlice';

export const store = configureStore({
  reducer: {
    products: productReducer,
    cart: cartReducer,
  },
  // Redux Toolkit includes redux-thunk middleware by default
  middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
});

export default store;
