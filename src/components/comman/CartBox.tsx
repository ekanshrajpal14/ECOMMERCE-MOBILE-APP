import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import React from 'react';
import { Minus, Plus } from 'lucide-react-native';
import { Colors } from '../../theme/Color';
import { truncateText } from '../../utils/globalHelpers';
import { useDispatch } from 'react-redux';
import {
  setAddToCart,
  subtractQuantity,
} from '../../redux/slices/productSlice';

interface CartProps {
  image: string;
  title: string;
  price: number;
  quantity?: number;
  id: number;
}

const CartBox = ({ image, title, price, quantity = 1, id }: CartProps) => {
  const dispatch = useDispatch();
  const addQty = (productId: number) => {
    dispatch(setAddToCart({ id: productId }));
  };
  const subtractQyt = (productId: number) => {
    dispatch(subtractQuantity({ id: productId }));
  };
  return (
    <View
      style={{
        padding: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 3px 5px 1px #ddddddb9',
        borderRadius: 5,
        height: 100,
      }}
    >
      <View style={{ flexDirection: 'row', gap: 15, alignItems: 'center' }}>
        <View
          style={{
            width: 70,
            height: 70,
            backgroundColor: '#dadada',
            borderRadius: 5,
            overflow: 'hidden',
          }}
        >
          <Image
            source={{ uri: image }}
            style={{ width: '100%', height: '100%' }}
          />
        </View>
        <View style={{ maxWidth: '60%' }}>
          <Text style={{ fontWeight: 500, fontSize: 15 }}>
            {truncateText(title)}
          </Text>
          <Text style={{ color: '#848484', marginBottom: 7, fontSize: 12 }}>
            Quantity : {quantity}
          </Text>
          <Text style={{ fontWeight: 800 }}>$ {price}</Text>
        </View>
      </View>
      <View
        style={{
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '100%',
        }}
      >
        <Pressable
          style={({ pressed }) => [
            styles.iconCover,
            { backgroundColor: Colors.primary },
            pressed && { transform: [{ scale: 1.2 }] },
          ]}
          onPress={() => addQty(id)}
        >
          <Plus size={20} color={'white'} />
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            styles.iconCover,
            pressed && { transform: [{ scale: 1.2 }] },
          ]}
          onPress={() => subtractQyt(id)}
        >
          <Minus size={20} />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  iconCover: {
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 1,
  },
});
export default CartBox;
