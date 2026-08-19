import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const quantityToAdd = Number(product.quantity) || 1;
      const existingItem = state.items.find((item) => item.id === product.id);

      if (existingItem) {
        existingItem.quantity += quantityToAdd;
      } else {
        state.items.push({
          id: product.id,
          name: product.name,
          price: product.price,
          description: product.description,
          catalogs: product.catalogs || [],
          quantity: quantityToAdd,
        });
      }
    },
    updateCart: (state, action) => {
      const { id, quantity } = action.payload;
      const newQty = Number(quantity);
      const existingItem = state.items.find((item) => item.id === id);

      if (existingItem) {
        if (newQty > 0) {
          existingItem.quantity = newQty;
        } else {
          state.items = state.items.filter((item) => item.id !== id);
        }
      }
    },
    removeFromCart: (state, action) => {
      const id = typeof action.payload === 'object' && action.payload.id !== undefined 
        ? action.payload.id 
        : action.payload;
      state.items = state.items.filter((item) => item.id !== id);
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, updateCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
