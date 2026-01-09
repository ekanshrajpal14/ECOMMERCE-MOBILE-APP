import { StatusBar, useColorScheme } from 'react-native';
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import MainAppNavigator from '../navigations/MainAppNavigator';
import AuthNavigator from '../navigations/AuthNavigator';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/slices/store';

// interface RootNavigatorProps {
//   isOnboardSeen: string;
// }

const RootNavigator = () => {
  const { isLoggedIn, isOnboardSeen } = useSelector(
    (state: RootState) => state.auth,
  );
  const isDarkMode = useColorScheme() === 'light';

  return (
    <NavigationContainer>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      {isLoggedIn ? (
        <MainAppNavigator />
      ) : (
        <AuthNavigator isOnboardSeen={isOnboardSeen} />
      )}
    </NavigationContainer>
  );
};

export default RootNavigator;
