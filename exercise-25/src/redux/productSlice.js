import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import initialProducts from '../data/products';

// Async thunk to simulate fetching products from an API
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 600));
      return initialProducts;
    } catch (error) {
      return rejectWithValue('Failed to fetch products');
    }
  }
);

// Async thunk to simulate adding a new product via an API
export const addProductAsync = createAsyncThunk(
  'products/addProductAsync',
  async (newProduct, { rejectWithValue }) => {
    try {
      // Simulate network delay for posting product
      await new Promise((resolve) => setTimeout(resolve, 600));
      const formattedProduct = {
        ...newProduct,
        id: newProduct.id ? String(newProduct.id) : Date.now().toString(),
        price: parseFloat(newProduct.price),
        catalogs: Array.isArray(newProduct.catalogs)
          ? newProduct.catalogs
          : (newProduct.catalogs || '')
              .split(',')
              .map((c) => c.trim())
              .filter(Boolean),
      };
      return formattedProduct;
    } catch (error) {
      return rejectWithValue('Failed to add product');
    }
  }
);

const initialState = {
  items: initialProducts,
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  addStatus: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addProduct: (state, action) => {
      state.items.push(action.payload);
    },
    resetAddStatus: (state) => {
      state.addStatus = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchProducts
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        // Only set if items is empty or sync with initial list
        if (state.items.length === 0) {
          state.items = action.payload;
        }
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch products';
      })
      // addProductAsync
      .addCase(addProductAsync.pending, (state) => {
        state.addStatus = 'loading';
      })
      .addCase(addProductAsync.fulfilled, (state, action) => {
        state.addStatus = 'succeeded';
        state.items.push(action.payload);
      })
      .addCase(addProductAsync.rejected, (state, action) => {
        state.addStatus = 'failed';
        state.error = action.payload || 'Failed to add product';
      });
  },
});

export const { addProduct, resetAddStatus } = productSlice.actions;
export default productSlice.reducer;
