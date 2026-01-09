import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: '',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.request.use(
  async config => {
    // later add logic
    return config;
  },
  error => Promise.reject(error),
);

export default axiosInstance;
