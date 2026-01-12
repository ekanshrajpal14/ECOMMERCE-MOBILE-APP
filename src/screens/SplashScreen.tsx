import { View, StyleSheet, Dimensions, Animated, Easing } from 'react-native';
import React, { useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { getItemAsyncStorage } from '../utils/asyncStorage';
import {
  fetchLoggedInUser,
  setCredentials,
  setIsOnboardSeen,
} from '../redux/slices/authSlice';
import { Colors } from '../theme/Color';
import { AppDispatch } from '../redux/slices/store';

const SplashScreen = () => {
  const dispatch = useDispatch<AppDispatch>();

  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.3)).current;

  const getData = async () => {
    const isOnboardSeen = await getItemAsyncStorage('isOnboardSeen');
    const accessToken = await getItemAsyncStorage('accessToken');

    if (isOnboardSeen) {
      dispatch(setIsOnboardSeen(isOnboardSeen === 'YES'));
    }

    if (accessToken) {
      dispatch(setCredentials(accessToken));
      dispatch(fetchLoggedInUser());
    }
  };

  useEffect(() => {
    getData();

    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 900,
        easing: Easing.out(Easing.bounce),
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.Text
        style={[
          styles.text,
          {
            opacity,
            transform: [{ scale }],
          },
        ]}
      >
        ECOM APP
      </Animated.Text>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    width: Dimensions.get('screen').width,
    height: Dimensions.get('screen').height,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
  },
  text: {
    fontSize: 42,
    fontWeight: '800',
    letterSpacing: 2,
    color: '#fff',
  },
});

export default SplashScreen;
