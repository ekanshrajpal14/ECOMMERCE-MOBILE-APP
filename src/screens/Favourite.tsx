import { View, Text, ScrollView, Dimensions } from 'react-native';
import React, { useState } from 'react';
import { Product } from '../types/productsTypes';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../redux/slices/store';
import ProductCard from '../components/products/ProductCard';
import { setFavouriteProduct } from '../redux/slices/productSlice';
import Loader from '../components/comman/Loader';
import { showToastMessage, ToastTypes } from '../utils/globalHelpers';

const Favourite = () => {
  const saveFavourites = useSelector(
    (state: RootState) => state.product.saveFavourites,
  );
  const dispatch = useDispatch();
  console.log(Dimensions.get('screen').width);

  return (
    <ScrollView style={{ padding: 10 }}>
      <Text style={{ fontSize: 16, fontWeight: 700, marginVertical: 10 }}>
        {saveFavourites.length} products
      </Text>
      <View
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: 'auto',
          paddingVertical: 10,
          paddingBottom: 20,
        }}
      >
        <View
          style={{
            width: Dimensions.get('screen').width,
            display: 'flex',
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          {saveFavourites && saveFavourites.length > 0 ? (
            saveFavourites.map((item: Product) => (
              <ProductCard
                key={item.id}
                id={item.id}
                price={item.price}
                title={item.title}
                images={item.images}
                markFavourite={() => {
                  dispatch(setFavouriteProduct(item));
                  showToastMessage(
                    ToastTypes.info,
                    'Item Removed',
                    '',
                    50,
                    1000,
                  );
                }}
                alreadyFav={
                  saveFavourites.findIndex(elem => elem.id === item.id) !== -1
                    ? true
                    : false
                }
              />
            ))
          ) : (
            <Text>No Favourite Marked</Text>
          )}
        </View>
      </View>
    </ScrollView>
  );
};

export default Favourite;
