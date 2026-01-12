import { View, Text, ScrollView, Image } from 'react-native';
import React, { useEffect, useState } from 'react';
import { Minus, Plus, Star } from 'lucide-react-native';
import { Colors } from '../theme/Color';
import SelectColorSize from '../components/products/SelectColorSize';
import {
  useSafeAreaInsets,
  SafeAreaView,
} from 'react-native-safe-area-context';
import Button from '../components/comman/Button';
import { fetchSingleProductDetails } from '../api/productApi';
import { Product } from '../types/productsTypes';
import Loader from '../components/comman/Loader';
import { useDispatch } from 'react-redux';
import { setAddToCart, subtractQuantity } from '../redux/slices/productSlice';
import { showToastMessage, ToastTypes } from '../utils/globalHelpers';

const ProductDetails = (props: any) => {
  const [productInfo, setProductInfo] = useState<Product | null>(null);
  const insets = useSafeAreaInsets();
  const [quantity, setQuantity] = useState(1);
  useEffect(() => {
    fetchSingleProductDetails(props.route.params.id).then(data => {
      setProductInfo(data);
    });
  }, [props]);
  const dispatch = useDispatch();
  const addQty = () => {
    if (!productInfo) return;
    dispatch(
      setAddToCart({
        id: productInfo.id,
        qty: quantity,
        price: productInfo?.price,
        image: productInfo.images[0],
        title: productInfo.title,
      }),
    );
    showToastMessage(ToastTypes.success, 'Added to cart', '', 50, 1000);
  };
  const subtractQyt = (productId: number) => {
    if (!productInfo) return;
    dispatch(subtractQuantity({ id: productInfo.id }));
  };
  return (
    <>
      {!productInfo ? (
        <View
          style={{
            width: '100%',
            height: '90%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Loader size={50} />
        </View>
      ) : (
        <>
          <ScrollView>
            <View>
              <View
                style={{
                  width: '100%',
                  height: 270,
                  backgroundColor: '#dadadaae',
                  padding: 20,
                }}
              >
                <Image
                  source={{ uri: productInfo?.images[0] }}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                  }}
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
                      {productInfo?.title}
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
                        <Star
                          size={13}
                          stroke={'none'}
                          fill={Colors.ratingStar}
                        />
                        <Text style={{ fontSize: 13 }}>4.8</Text>
                      </View>
                    </View>
                  </View>
                  <View>
                    <Text style={{ fontSize: 12 }}>Price</Text>
                    <Text
                      style={{
                        fontWeight: 800,
                        fontSize: 16,
                        color: Colors.primary,
                      }}
                    >
                      $ ${productInfo?.price}
                    </Text>
                  </View>
                </View>

                <View style={{ marginTop: 10 }}>
                  <Text style={{ fontWeight: 800, marginBottom: 5 }}>
                    Select Color
                  </Text>
                  <View style={{ flexDirection: 'row', gap: 10 }}>
                    {['red', 'green', 'blue', 'black', 'white'].map(
                      (color, index) => (
                        <SelectColorSize colorOrText={color} key={index} />
                      ),
                    )}
                  </View>
                </View>

                <View style={{ marginTop: 10 }}>
                  <Text style={{ fontWeight: 800, marginBottom: 5 }}>
                    Select Size
                  </Text>
                  <View style={{ flexDirection: 'row', gap: 10 }}>
                    {['S', 'M', 'L', 'XL', 'XXL'].map((text, index) => (
                      <SelectColorSize
                        colorOrText={text}
                        isText={true}
                        key={index}
                      />
                    ))}
                  </View>
                </View>

                <View style={{ marginTop: 10 }}>
                  <Text style={{ fontWeight: 800, marginBottom: 5 }}>
                    Quantity
                  </Text>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 10,
                    }}
                  >
                    <Minus
                      size={20}
                      onPress={() => {
                        quantity > 1 ? setQuantity(quantity - 1) : null;
                        showToastMessage(
                          ToastTypes.info,
                          'Quantity Updated',
                          '',
                          50,
                          1000,
                        );
                      }}
                    />
                    <SelectColorSize
                      colorOrText={`${quantity}`}
                      isText={true}
                      containerStyleProps={{
                        paddingHorizontal: 10,
                        paddingVertical: 5,
                      }}
                      textStyle={{ fontSize: 15 }}
                    />
                    <Plus
                      size={20}
                      onPress={() => {
                        quantity < 100 ? setQuantity(quantity + 1) : null;
                        showToastMessage(
                          ToastTypes.info,
                          'Quantity Updated',
                          '',
                          50,
                          700,
                        );
                      }}
                    />
                  </View>
                </View>

                <View style={{ marginTop: 10 }}>
                  <Text style={{ fontWeight: 800, marginBottom: 5 }}>
                    Description
                  </Text>
                  <Text>{productInfo?.description}</Text>
                </View>
              </View>
            </View>
          </ScrollView>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-evenly',
              paddingVertical: 10,
              paddingBottom: insets.bottom + 6,
            }}
          >
            <Button
              customCss={{
                width: '40%',
                borderWidth: 1,
                height: 45,
                borderColor: Colors.primary,
              }}
              label="Add to Cart"
              customTextCss={{ color: Colors.primary }}
              handleButtonClick={addQty}
            />
            <Button
              customCss={{
                width: '40%',
                backgroundColor: Colors.primary,
                height: 45,
              }}
              customTextCss={{ color: '#fff', fontWeight: 800 }}
              label="Buy Now"
              handleButtonClick={() => props.navigation.navigate('Shipping')}
            />
          </View>
        </>
      )}
    </>
  );
};

export default ProductDetails;
