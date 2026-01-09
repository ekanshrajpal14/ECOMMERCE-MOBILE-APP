import { View, Text, Image, Pressable } from 'react-native';
import React from 'react';
import { Heart, Plus, Star } from 'lucide-react-native';
import { truncateText } from '../../utils/globalHelpers';
import { Colors } from '../../theme/Color';
import { useNavigation } from '@react-navigation/native';

interface ProductCardProps {
  id: number;
  images: string[];
  title: string;
  price: number;
}

const ProductCard = ({ images, title, price, id }: ProductCardProps) => {
  const naviation = useNavigation<any>();
  return (
    <Pressable
      style={{
        width: '45%',
      }}
      onPress={() => naviation.navigate('ProductDetails', { params: id })}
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
          {/* <Heart
            style={{ position: 'absolute', right: 3, top: 3 }}
            stroke={'none'}
            fill={'red'}
            size={18}
          /> */}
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
            <View
              style={{
                backgroundColor: Colors.primary,
                borderRadius: '50%',
                padding: 3,
              }}
            >
              <Plus size={18} color={'white'} />
            </View>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

export default ProductCard;
