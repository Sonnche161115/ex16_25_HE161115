// Action Types
export const ADD_TO_CART = 'cart/addToCart';
export const UPDATE_CART = 'cart/updateCart';
export const REMOVE_FROM_CART = 'cart/removeFromCart';
export const CLEAR_CART = 'cart/clearCart';

// Action Creators
export const addToCart = (product, quantity = 1) => ({
  type: ADD_TO_CART,
  payload: {
    ...product,
    quantity: Number(quantity) || 1,
  },
});

export const updateCart = (id, quantity) => ({
  type: UPDATE_CART,
  payload: {
    id,
    quantity: Number(quantity),
  },
});

export const removeFromCart = (id) => ({
  type: REMOVE_FROM_CART,
  payload: {
    id,
  },
});

export const clearCart = () => ({
  type: CLEAR_CART,
});
