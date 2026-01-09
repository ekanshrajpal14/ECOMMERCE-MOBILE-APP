import { View, Text, Image } from 'react-native'
import React from 'react'
import Button from './Button';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../../theme/Color';

const HomeSlider = () => {
  return (
    <View style={{ paddingHorizontal: 15 }}>
      <LinearGradient
        colors={[Colors.primary, '#9dc7fb']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{
          width: '100%',
          height: 150,
          borderRadius: 20,
          marginTop: 20,
          justifyContent: 'center',
          gap: 20,
          padding: 20,
          position: 'relative',
        }}
      >
        <View>
          <Text style={{ fontSize: 15, fontWeight: 500 }}>Upto</Text>
          <Text style={{ fontSize: 20, fontWeight: 600 }}>30% Discount</Text>
        </View>
        <View style={{ width: '35%' }}>
          <Button
            customTextCss={{
              color: '#000',
              fontWeight: 500,
            }}
            customCss={{ backgroundColor: '#fff', height: 30 }}
            label="Order Now"
          />
        </View>
        <Image
          source={require('../../assets/images/boy.png')}
          style={{
            width: 165,
            height: 165,
            objectFit: 'contain',
            position: 'absolute',
            bottom: 0,
            right: 0,
          }}
        />
      </LinearGradient>
    </View>
  );
}

export default HomeSlider