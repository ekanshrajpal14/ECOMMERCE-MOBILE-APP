import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Cart from '../screens/Cart';
import Favourite from '../screens/Favourite';
import Profile from '../screens/Profile';
import Home from '../screens/Home';
import {
  Home as HomeIcon,
  ShoppingCart,
  Heart,
  User,
} from 'lucide-react-native';
import { Colors } from '../theme/Color';

const Tab = createBottomTabNavigator();
const MainAppNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        // eslint-disable-next-line react/no-unstable-nested-components
        tabBarIcon: ({ color, size, focused }) => {
          let Icon;

          switch (route.name) {
            case 'Home':
              Icon = HomeIcon;
              break;
            case 'Cart':
              Icon = ShoppingCart;
              break;
            case 'Favourite':
              Icon = Heart;
              break;
            case 'Profile':
              Icon = User;
              break;
            default:
              Icon = HomeIcon;
          }

          return (
            <Icon color={color} size={size} strokeWidth={focused ? 2.2 : 1.7} />
          );
        },
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: '#999',
        // tabBarShowLabel: false,
        // tabBarIconStyle: {
        //   justifyContent: 'center',
        //   alignItems: 'center',
        // },

        // tabBarItemStyle: {
        //   justifyContent: 'center',
        //   alignItems: 'center',
        // },
        tabBarStyle: {
          // height: 60,
          // paddingBottom: 0,
          // paddingTop: 5,
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{ headerShown: false }}
      />
      <Tab.Screen name="Cart" component={Cart} />
      <Tab.Screen
        name="Favourite"
        component={Favourite}
        options={{ title: 'Favourite' }}
      />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
};

export default MainAppNavigator;
