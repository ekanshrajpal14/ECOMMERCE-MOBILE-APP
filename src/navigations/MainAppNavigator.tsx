import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Cart from '../screens/Cart';
import Favourite from '../screens/Favourite';
import Profile from '../screens/Profile';
import HomeTabNavigator from './HomeTabNavigator';

const Tab = createBottomTabNavigator();
const MainAppNavigator = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Home"
        component={HomeTabNavigator}
        options={{ headerShown: false }}
      />
      <Tab.Screen name="Cart" component={Cart} />
      <Tab.Screen
        name="Fav"
        component={Favourite}
        options={{ title: 'Favourite' }}
      />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
};

export default MainAppNavigator;
