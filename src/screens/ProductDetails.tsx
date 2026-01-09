import { View, Text, ScrollView, Image } from 'react-native';
import React from 'react';
import { Star } from 'lucide-react-native';
import { Colors } from '../theme/Color';

const ProductDetails = () => {
  return (
    <ScrollView>
      <View>
        <View
          style={{
            width: '100%',
            height: 300,
            backgroundColor: '#dadadaae',
            padding: 20,
          }}
        >
          <Image
            source={require('../assets/images/boy.png')}
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
        </View>
        <View style={{ paddingVertical: 10, paddingHorizontal: 20 }}>
          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <View
              style={{
                maxWidth: '74%',
              }}
            >
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: 800,
                }}
              >
                Hej klwnn kwnw dkwml wmlwml wmlm lwmk mwkndw nkwndk nwkn d
                {/* {truncateText('Here Title of Product w wlm lwmlm lwm m',30)} */}
              </Text>
              <View>
                <View
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 3,
                  }}
                >
                  <Star size={13} stroke={'none'} fill={Colors.ratingStar} />
                  <Text style={{ fontSize: 13 }}>4.8</Text>
                </View>
              </View>
            </View>
            <View>
              <Text style={{ fontSize: 12 }}>Price</Text>
              <Text
                style={{ fontWeight: 800, fontSize: 16, color: Colors.primary }}
              >
                $ 149.99
              </Text>
            </View>
          </View>

          {/* Select Color */}
          <View style={{ marginTop: 10 }}>
            <Text style={{ fontWeight: 800, marginBottom: 5 }}>
              Select Color
            </Text>
            <View
              style={{
                width: 35,
                height: 37,
                backgroundColor: '#dadada8a',
                borderRadius: 5,
                // borderWidth: 1,
              }}
            ></View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default ProductDetails;
