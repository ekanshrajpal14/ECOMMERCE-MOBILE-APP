import axios from 'axios';
import { getItemAsyncStorage } from '../utils/asyncStorage';

const axiosInstance = axios.create({
  baseURL: '',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.request.use(
  async config => {
    const accessToken = await getItemAsyncStorage("accessToken");
    config.headers.Authorization = `Bearer ${accessToken}`;
    return config;
  },
  error => Promise.reject(error),
);

export default axiosInstance;
