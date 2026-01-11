// api/fetchDataWithPromise.ts
import { AxiosRequestConfig, Method } from 'axios';
import axiosInstance from './axiosInstance';

/**
 * Generic API caller using existing axios instance
 */
export interface FetchDataOptions<TRequest = unknown> {
  endpoint: string;
  method?: Method;
  data?: TRequest;
  params?: Record<string, unknown>;
  config?: AxiosRequestConfig;
}

export async function fetchDataWithPromise<TResponse = unknown, TRequest = unknown>(
  options: FetchDataOptions<TRequest>,
): Promise<TResponse> {
  const { endpoint, method = 'GET', data, params, config = {} } = options;

  return axiosInstance({
    url: endpoint,
    method,
    data,
    params,
    ...config,
  })
    .then(response => response.data as TResponse)
    .catch(error => {
      // Optional: centralized logging
      console.error('API Error:', error);
      throw error;
    });
}
