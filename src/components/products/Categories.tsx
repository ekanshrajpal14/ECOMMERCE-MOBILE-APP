import { View, Text, FlatList, Dimensions } from 'react-native';
import React, { useEffect, useState } from 'react';
import ProductCard from './ProductCard';
import Button from '../comman/Button';
import { Category, Product } from '../../types/productsTypes';
import Loader from '../comman/Loader';
import {
  setFavouriteProduct,
} from '../../redux/slices/productSlice';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../redux/slices/store';
import { showToastMessage, ToastTypes } from '../../utils/globalHelpers';

interface CategoriesProps {
  products: Product[];
  categories: Category[];
}

const Categories = ({ categories, products }: CategoriesProps) => {
  const dispatch = useDispatch();
  const [activeCategory, setActiveCategory] = useState<number>(0);
  const { saveFavourites, cart } = useSelector(
    (state: RootState) => state.product,
  );
  console.log(cart);
  

  return (
    <>
      <View style={{ paddingHorizontal: 15 }}>
        <Text
          style={{
            fontSize: 20,
            fontWeight: 700,
            paddingTop: 20,
            paddingBottom: 10,
          }}
        >
          Category
        </Text>
      </View>
      <FlatList
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={{ paddingVertical: 10, paddingLeft: 15 }}
        renderItem={({ item }) => (
          <View style={{ marginRight: 30, minWidth: 70 }}>
            <Button
              label={item.name}
              customCss={
                activeCategory === item.id
                  ? {
                      backgroundColor: '#000',
                      height: 30,
                      paddingHorizontal: 15,
                    }
                  : {
                      backgroundColor: '#dadada',
                      height: 30,
                      paddingHorizontal: 15,
                    }
              }
              customTextCss={
                activeCategory === item.id
                  ? { color: '#fff' }
                  : { color: '#000' }
              }
              handleButtonClick={() => setActiveCategory(item.id)}
            />
          </View>
        )}
      />
      <View
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: 'auto',
          paddingVertical: 10,
        }}
      >
        <View
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          {products && products.length > 0 ? (
            products.map((item: Product) => (
              <ProductCard
                key={item.id}
                id={item.id}
                price={item.price}
                title={item.title}
                images={item.images}
                markFavourite={() => {
                  dispatch(setFavouriteProduct(item));
                  showToastMessage(ToastTypes.info,"Favourites Section Updated","",50,1000)
                }}
                alreadyFav={
                  saveFavourites.findIndex(elem => elem.id === item.id) !== -1
                    ? true
                    : false
                }
              />
            ))
          ) : (
            <Loader />
          )}
        </View>
      </View>
    </>
  );
};

export default Categories;
