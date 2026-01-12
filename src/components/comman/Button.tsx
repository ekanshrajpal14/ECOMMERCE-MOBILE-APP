import {
  View,
  Text,
  Pressable,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import React from 'react';
import Loader from './Loader';

interface ButtonProps {
  customCss?: StyleProp<ViewStyle>;
  label?: string;
  customTextCss?: StyleProp<TextStyle>;
  handleButtonClick?: () => void;
  isLoader?: boolean;
  loaderColor?: string;
  size?: number;
}
const Button = ({
  customCss,
  label = 'Click Here',
  customTextCss,
  handleButtonClick,
  isLoader = false,
  loaderColor = '#fff',
  size = 30,
}: ButtonProps) => {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.btn,
        customCss,
        pressed && styles.pressed,
      ]}
      onPress={handleButtonClick}
    >
      {isLoader ? (
        <Loader size={size} color={loaderColor} />
      ) : (
        <Text style={[customTextCss]}>{label}</Text>
      )}
    </Pressable>
  );
};
const styles = StyleSheet.create({
  btn: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 30,
    height: 50,
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.97 }],
  },
});

export default Button;
