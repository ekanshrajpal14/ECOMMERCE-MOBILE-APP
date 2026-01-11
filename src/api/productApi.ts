import { Product } from '../types/productsTypes';
import axiosInstance from './axiosInstance';
import { fetchDataWithPromise } from './fetchData';

export const fetchCategoriesOfProductAPI = () => {
  return axiosInstance.get(
    'https://api.escuelajs.co/api/v1/categories?limit=5',
  );
};

export const fetchProductsAPI = (offset: number = 0, limit: number = 20) =>
  axiosInstance.get(
    `https://api.escuelajs.co/api/v1/products?offset=${offset}&limit=${limit}`,
  );

export const fetchSingleProductDetails = async (id: number) => {
  try {
    const response = await fetchDataWithPromise<Product>({
      endpoint: `https://api.escuelajs.co/api/v1/products/${id}`,
      method: 'GET',
    });
    return response;
  } catch (error: any) {
    throw new Error('Error' + error.message);
  }
};
