import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  fetchCategoriesOfProductAPI,
  fetchProductsAPI,
} from '../../api/productApi';

export interface ProductState {
  productCategory: any;
  isCategoryFetched: boolean;
  isLoadingCategory: boolean;
  errorCategory: any;

  products: any;
  isProductsFetched: boolean;
  isLoadingProducts: boolean;
  errorProducts: any;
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

export const { setCategoryState,setProductState } = productSlice.actions;
export default productSlice.reducer;
