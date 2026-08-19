import { ADD_TO_CART, UPDATE_CART, REMOVE_FROM_CART, CLEAR_CART } from './actions';

const initialState = {
  items: [],
};

export const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TO_CART: {
      const product = action.payload;
      const quantityToAdd = Number(product.quantity) || 1;
      const existingIndex = state.items.findIndex((item) => item.id === product.id);

      if (existingIndex >= 0) {
        const updatedItems = state.items.map((item, index) =>
          index === existingIndex
            ? { ...item, quantity: item.quantity + quantityToAdd }
            : item
        );
        return { ...state, items: updatedItems };
      }

      return {
        ...state,
        items: [
          ...state.items,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            description: product.description,
            catalogs: product.catalogs || [],
            quantity: quantityToAdd,
          },
        ],
      };
    }

    case UPDATE_CART: {
      const { id, quantity } = action.payload;
      const newQty = Number(quantity);

      if (newQty <= 0) {
        return {
          ...state,
          items: state.items.filter((item) => item.id !== id),
        };
      }

      return {
        ...state,
        items: state.items.map((item) =>
          item.id === id ? { ...item, quantity: newQty } : item
        ),
      };
    }

    case REMOVE_FROM_CART: {
      const id = typeof action.payload === 'object' && action.payload.id !== undefined
        ? action.payload.id
        : action.payload;

      return {
        ...state,
        items: state.items.filter((item) => item.id !== id),
      };
    }

    case CLEAR_CART:
      return {
        ...state,
        items: [],
      };

    default:
      return state;
  }
};

export default cartReducer;
