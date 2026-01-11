import { View, Text, ViewStyle, TextStyle } from 'react-native';
import React from 'react';
import { Circle, LucideIcon } from 'lucide-react-native';

interface SelectColorSizeProps {
  colorOrText?: string;
  isText?: boolean;
  iconSize?: number;
  containerStyleProps?: ViewStyle;
  textStyle?: TextStyle;
  iconStyle?: ViewStyle;
}

const SelectColorSize = ({
  colorOrText = 'red',
  isText = false,
  iconSize = 20,
  textStyle = { paddingHorizontal: 5, fontSize: 15 },
  containerStyleProps = { minWidth: 37, height: 35 },
  iconStyle = {},
}: SelectColorSizeProps) => {
  return (
    <View
      style={[
        {
          backgroundColor: '#dadada8a',
          borderRadius: 5,
          alignItems: 'center',
          justifyContent: 'center',
        },
        containerStyleProps,
      ]}
    >
      {isText ? (
        <Text style={[textStyle]}>{colorOrText}</Text>
      ) : (
        <Circle
          stroke={'none'}
          fill={colorOrText}
          size={iconSize}
          style={[iconStyle]}
        />
      )}
    </View>
  );
};

export default SelectColorSize;
