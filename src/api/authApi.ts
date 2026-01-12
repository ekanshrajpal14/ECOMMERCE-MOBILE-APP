import axiosInstance from './axiosInstance';

export const loginApi = async (body: any) => {
  return axiosInstance.post('https://api.escuelajs.co/api/v1/auth/login', body);
};

export const registerUser = async (body: any) => {
  return axiosInstance.post('https://api.escuelajs.co/api/v1/users', body);
};

export const authUser = async () => {
  return axiosInstance.get('https://api.escuelajs.co/api/v1/auth/profile');
};
