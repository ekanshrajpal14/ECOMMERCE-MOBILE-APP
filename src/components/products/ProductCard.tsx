import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import React from 'react';
import { Heart, Plus, Star } from 'lucide-react-native';
import {
  showToastMessage,
  ToastTypes,
  truncateText,
} from '../../utils/globalHelpers';
import { Colors } from '../../theme/Color';
import { useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { setAddToCart } from '../../redux/slices/productSlice';

interface ProductCardProps {
  id: number;
  images: string[];
  title: string;
  price: number;
  markFavourite: () => void;
  alreadyFav: boolean;
}

const ProductCard = ({
  images,
  title,
  price,
  id,
  markFavourite,
  alreadyFav,
}: ProductCardProps) => {
  const naviation = useNavigation<any>();
  const dispatch = useDispatch();
  const addToCart = (data: any) => {
    console.log(data);
    dispatch(setAddToCart(data));
  };
  return (
    <Pressable
      style={{
        width: '45%',
      }}
      onPress={() => naviation.navigate('ProductDetails', { id })}
    >
      <View
        style={{
          padding: 10,
          width: '100%',
          minHeight: 230,
          boxShadow: '0px 0px 5px 2px #0000001a',
          borderRadius: 5,
        }}
      >
        <View
          style={{
            backgroundColor: '#dadada',
            width: '100%',
            height: 150,
            borderRadius: 5,
            position: 'relative',
          }}
        >
          <Pressable
            style={({ pressed }) => [
              styles.absoluteBtn,
              pressed && styles.pressed,
            ]}
            onPress={markFavourite}
          >
            <Heart
              stroke={alreadyFav ? 'none' : 'black'}
              fill={alreadyFav ? 'red' : 'none'}
              size={20}
            />
          </Pressable>
          <Image
            source={{ uri: images[0] }}
            style={{ width: '100%', height: '100%' }}
          />
        </View>
        <View
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-evenly',
            width: '100%',
            paddingTop: 10,
          }}
        >
          <View style={{ width: '100%' }}>
            <Text style={{ fontSize: 13, color: '#484848ff' }}>
              {truncateText(title)}
            </Text>
          </View>
          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              width: '100%',
              marginTop: 4,
              marginBottom: 5,
              gap: 3,
            }}
          >
            <Star fill={'gold'} color={Colors.ratingStar} size={17} />
            <Text style={{ fontSize: 12 }}>4.5</Text>
          </View>
          <View
            style={{
              display: 'flex',
              alignItems: 'center',
              flexDirection: 'row',
              justifyContent: 'space-between',
              width: '100%',
            }}
          >
            <Text style={{ fontWeight: 800 }}>$ {price}</Text>
            <Pressable
              style={({ pressed }) => [
                styles.cartAdd,
                pressed && styles.pressed,
              ]}
              onPress={() => {
                addToCart({ id, qty: 1, title, image: images[0], price });
                showToastMessage(ToastTypes.success, 'Added to card');
              }}
            >
              <Plus size={18} color={'white'} />
            </Pressable>
          </View>
        </View>
      </View>
    </Pressable>
  );
};
const styles = StyleSheet.create({
  absoluteBtn: {
    position: 'absolute',
    right: 3,
    top: 3,
    zIndex: 999,
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 1.2 }],
  },
  cartAdd: {
    backgroundColor: Colors.primary,
    borderRadius: '50%',
    padding: 4,
  },
});

export default ProductCard;
