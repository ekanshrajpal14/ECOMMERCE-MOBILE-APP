import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  fetchCategoriesOfProductAPI,
  fetchProductsAPI,
} from '../../api/productApi';
import { Cart, Product } from '../../types/productsTypes';

export interface ProductState {
  productCategory: any;
  isCategoryFetched: boolean;
  isLoadingCategory: boolean;
  errorCategory: any;

  products: any;
  isProductsFetched: boolean;
  isLoadingProducts: boolean;
  errorProducts: any;

  saveFavourites: Product[];
  cart: Cart[];
}

const initialState: ProductState = {
  productCategory: null,
  isCategoryFetched: false,
  isLoadingCategory: false,
  errorCategory: null,

  products: null,
  isLoadingProducts: false,
  isProductsFetched: false,
  errorProducts: false,

  saveFavourites: [],
  cart: [],
};

export const fetchProductCategories = createAsyncThunk(
  'fetch/category',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetchCategoriesOfProductAPI();
      return response.data;
    } catch (error: any) {
      rejectWithValue(error?.response?.data);
    }
  },
);

export const fetchProducts = createAsyncThunk(
  'fetch/products',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetchProductsAPI();
      return response.data;
    } catch (error: any) {
      rejectWithValue(error?.response?.data);
    }
  },
);

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    setCategoryState: state => {
      state.isCategoryFetched = false;
      state.errorCategory = null;
      state.isLoadingCategory = false;
    },
    setProductState: state => {
      state.isProductsFetched = false;
      state.errorCategory = null;
      state.isLoadingCategory = false;
    },
    setFavouriteProduct: (state, action: PayloadAction<Product>) => {
      const index = state.saveFavourites.findIndex(
        item => item.id === action.payload.id,
      );

      if (index !== -1) {
        state.saveFavourites.splice(index, 1);
      } else {
        state.saveFavourites.push(action.payload);
      }
    },

    setAddToCart: (state, action: PayloadAction<Cart>) => {
      const item = state.cart.find(e => e.id === action.payload.id);
      if (item && item.qty) {
        item.qty += action.payload.qty ? action.payload.qty : 1;
      } else {
        state.cart.push({ ...action.payload });
      }
    },
    subtractQuantity: (state, action: PayloadAction<Cart>) => {
      const item = state.cart.find(e => e.id === action.payload.id);
      if (!item || !item.qty) return;
      if (item.qty <= 1) {
        const index = state.cart.findIndex(e => e.id === action.payload.id);
        state.cart.splice(index, 1);
      } else {
        item.qty -= 1;
      }
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchProductCategories.pending, state => {
        state.isLoadingCategory = true;
        state.errorCategory = null;
      })
      .addCase(fetchProductCategories.fulfilled, (state, action) => {
        state.productCategory = action.payload;
        state.isCategoryFetched = true;
        state.isLoadingCategory = false;
      })
      .addCase(fetchProductCategories.rejected, (state, action) => {
        state.errorCategory = action.payload;
        state.isLoadingCategory = false;
      });
    builder
      .addCase(fetchProducts.pending, state => {
        state.isLoadingCategory = true;
        state.errorProducts = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoadingCategory = false;
        state.isProductsFetched = true;
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.isLoadingProducts = false;
        state.errorProducts = action.payload;
      });
  },
});

export const {
  setCategoryState,
  setProductState,
  setFavouriteProduct,
  setAddToCart,
  subtractQuantity,
} = productSlice.actions;
export default productSlice.reducer;
