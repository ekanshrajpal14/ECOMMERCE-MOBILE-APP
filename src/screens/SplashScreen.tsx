import { View, Text, StyleSheet, Dimensions } from 'react-native';
import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getItemAsyncStorage } from '../utils/asyncStorage';
import { setCredentials, setIsOnboardSeen } from '../redux/slices/authSlice';

const SplashScreen = () => {
  const dispatch = useDispatch();
  const getData = async () => {
    const s = await getItemAsyncStorage('isOnboardSeen');
    const accessToken = await getItemAsyncStorage('accessToken');
    if (s) {
      dispatch(setIsOnboardSeen(s === 'YES' ? true : false));
    }
    if (accessToken) {
      dispatch(setCredentials(accessToken));
    }
  };
  useEffect(() => {
    getData();
  });

  return (
    <View style={styles.render}>
      <Text style={styles.text}>ECOM APP</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  render: {
    width: Dimensions.get('screen').width,
    height: Dimensions.get('screen').height - 50,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#dadada',
  },
  text: {
    fontSize: 30,
  },
});

export default SplashScreen;
