import { View, Text, StyleProp, ViewStyle, Pressable } from 'react-native';
import React from 'react';

interface AddressProps {
  title: string;
  para?: string;
  icon?: IconComponent;
  iconSize?: number;
  iconColor?: string;
  iconStyle?: StyleProp<ViewStyle>;
  onSelect?: () => void;
  index?:boolean;
}
type IconComponent = React.ComponentType<{
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
}>;

const Address: React.FC<AddressProps> = ({
  title,
  para,
  icon: Icon,
  iconSize = 25,
  iconColor = 'black',
  iconStyle,
  onSelect,
  index
}) => {
  const renderIcon = () =>
    Icon ? (
      <Icon size={iconSize} color={iconColor} style={[iconStyle]} />
    ) : null;
  return (
    <Pressable
      onPress={onSelect}
    >
      <View
        style={[
          {
            flexDirection: 'row',
            alignItems: 'center',
            padding: 10,
            gap: 20,
            borderRadius: 10,
          },
          index && { backgroundColor: '#e8e8e8',borderRadius:10 },
        ]}
      >
        <View
          style={{
            width: 65,
            height: 65,
            backgroundColor: '#d5d2d2',
            borderRadius: 32.5,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {renderIcon()}
        </View>
        <View style={{ maxWidth: '65%' }}>
          <Text style={{ fontSize: 18, fontWeight: 700 }}>{title}</Text>
          {para && <Text style={{ color: '#aeaeae' }}>{para}</Text>}
        </View>
      </View>
    </Pressable>
  );
};

export default Address;
