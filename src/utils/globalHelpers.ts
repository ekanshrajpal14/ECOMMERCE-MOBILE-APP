import Toast from 'react-native-toast-message';

export enum ToastTypes {
  success = 'success',
  info = 'info',
  error = 'error',
}

export const showToastMessage = (
  type: ToastTypes,
  text1?: string,
  text2?: string,
  topOffset: number = 50,
  time: number = 500,
) => {
  Toast.show({
    type,
    text1,
    text2,
    topOffset,
    visibilityTime: time,
  });
};

export function truncateText(text: string, maxLength = 16) {
  if (!text) return '';
  return text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
}

export const getRandomHexColor = (): string => {
  return (
    '#' +
    Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, '0')
  );
};
