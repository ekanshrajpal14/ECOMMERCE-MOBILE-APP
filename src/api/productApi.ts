import axiosInstance from './axiosInstance';

export const fetchCategoriesOfProductAPI = () => {
  return axiosInstance.get(
    'https://api.escuelajs.co/api/v1/categories?limit=5',
  );
};

export const fetchProductsAPI = (offset: number = 0, limit: number = 20) =>
  axiosInstance.get(
    `https://api.escuelajs.co/api/v1/products?offset=${offset}&limit=${limit}`,
  );
