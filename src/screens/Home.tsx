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
  const data: any = useSelector<RootState>(state => state.product);
  // useEffect(() => {
  //   dispatch(fetchProductCategories());
  //   dispatch(fetchProducts());
  //   // return () => (dispatch = null);
  // }, [dispatch]);
  useFocusEffect(
    useCallback(() => {
      dispatch(fetchProductCategories());
      dispatch(fetchProducts());
    }, [dispatch]),
  );
  return (
    <ScrollView>
      <Navbar />

      <HomeSlider />

      <Categories categories={data.productCategory} products={data.products} />
    </ScrollView>
  );
};

export default Home;
