import AsyncStorage from '@react-native-async-storage/async-storage';

export const setItemAsyncStorage = async (key: string, value: string) => {
  await AsyncStorage.setItem(key, value);
};

export const getItemAsyncStorage = async (key: string) => {
  return await AsyncStorage.getItem(key);
};

export const removeItemAsyncStorage = async (key: string) => {
  await AsyncStorage.removeItem(key);
};
