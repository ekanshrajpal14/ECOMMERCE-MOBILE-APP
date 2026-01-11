import { StatusBar, useColorScheme } from 'react-native';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import MainAppNavigator from '../navigations/MainAppNavigator';
import AuthNavigator from '../navigations/AuthNavigator';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/slices/store';
import AppStackNavigator from '../navigations/AppStackNavigator';

const RootNavigator = () => {
  const {
    isLoggedIn,
    isOnboardSeen,
  }: { isLoggedIn: boolean; isOnboardSeen: boolean } = useSelector(
    (state: RootState) => state.auth,
  );
  const isDarkMode = useColorScheme() === 'light';

  return (
    <NavigationContainer>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      {isLoggedIn ? (
        <AppStackNavigator/>
      ) : (
        <AuthNavigator isOnboardSeen={isOnboardSeen} />
      )}
    </NavigationContainer>
  );
};

export default RootNavigator;
