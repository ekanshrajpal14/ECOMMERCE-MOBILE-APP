import { ScrollView } from 'react-native';
import React, { useCallback, useEffect } from 'react';
import Navbar from '../components/comman/Navbar';
import HomeSlider from '../components/comman/HomeSlider';
import Categories from '../components/products/Categories';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchProductCategories,
  fetchProducts,
} from '../redux/slices/productSlice';
import { AppDispatch, RootState } from '../redux/slices/store';
import { useFocusEffect } from '@react-navigation/native';

const Home = (props: any) => {
  let dispatch = useDispatch<AppDispatch>();
  const { product, auth } = useSelector((state: RootState) => state);

  useFocusEffect(
    useCallback(() => {
      dispatch(fetchProductCategories());
      dispatch(fetchProducts());
    }, [dispatch]),
  );
  return (
    <ScrollView>
      <Navbar name={auth?.user?.name || ''} image={auth?.user?.avatar || ''} />

      <HomeSlider />

      <Categories
        categories={product.productCategory}
        products={product.products}
      />
    </ScrollView>
  );
};

export default Home;
