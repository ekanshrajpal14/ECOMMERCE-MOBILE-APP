import { Eye, EyeOff } from 'lucide-react-native';
import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TextInputProps,
  ViewStyle,
  StyleProp,
} from 'react-native';

type IconComponent = React.ComponentType<{
  size?: number;
  color?: string;
  strokeWidth?: number;
  style?: StyleProp<ViewStyle>;
}>;

interface CustomInputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  icon?: IconComponent;
  iconPosition?: 'left' | 'right';
  iconSize?: number;
  iconColor?: string;
  iconStrokeWidth?: number;
  iconStyle?: StyleProp<ViewStyle>;
  inputProps?: TextInputProps;
  containerStyle?: StyleProp<ViewStyle>;
  inputWrapperStyle?: StyleProp<ViewStyle>;
  eyeButton?: boolean;
  onPressEyeBtn?: () => void;
  reverseEyeBtn?:boolean;
}

const CustomInput: React.FC<CustomInputProps> = ({
  label,
  placeholder = 'Enter text',
  value,
  onChangeText,

  icon: Icon,
  iconPosition = 'left',
  iconSize = 20,
  iconColor = '#777',
  iconStrokeWidth = 1.8,
  iconStyle,

  inputProps,
  containerStyle,
  inputWrapperStyle,

  eyeButton = false,
  onPressEyeBtn,
  reverseEyeBtn = false
}) => {
  const renderIcon = () =>
    Icon ? (
      <Icon
        size={iconSize}
        color={iconColor}
        strokeWidth={iconStrokeWidth}
        style={[
          styles.icon,
          iconPosition === 'right' && styles.rightIcon,
          iconStyle,
        ]}
      />
    ) : null;

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}

      <View style={[styles.inputWrapper, inputWrapperStyle]}>
        {iconPosition === 'left' && renderIcon()}

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#999"
          style={styles.input}
          {...inputProps}
        />
        {eyeButton &&
          (reverseEyeBtn ? (
            <EyeOff
              size={iconSize}
              color={'grey'}
              style={[styles.icon, styles.rightIcon]}
              onPress={onPressEyeBtn}
            />
          ) : (
            <Eye
              size={iconSize}
              color={'grey'}
              style={[styles.icon, styles.rightIcon]}
              onPress={onPressEyeBtn}
            />
          ))}
        {iconPosition === 'right' && renderIcon()}
      </View>
    </View>
  );
};

export default CustomInput;

const styles = StyleSheet.create({
  container: {
    width: '80%',
    marginVertical: 10,
  },
  label: {
    fontSize: 14,
    color: '#333',
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CFCFCF',
    borderRadius: 30,
    paddingHorizontal: 16,
    height: 50,
  },
  icon: {
    marginRight: 10,
  },
  rightIcon: {
    marginRight: 0,
    marginLeft: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#000',
  },
});
