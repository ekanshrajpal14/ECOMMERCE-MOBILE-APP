import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Walkover from '../screens/Walkover';
import Login from '../screens/Login';
import Register from '../screens/Register';

interface AuthProps {
  isOnboardSeen: boolean;
}
const Stack = createNativeStackNavigator();
const AuthNavigator = ({ isOnboardSeen }: AuthProps) => {
  return (
    <Stack.Navigator>
      {!isOnboardSeen && (
        <Stack.Screen
          name="walkover"
          component={Walkover}
          options={{ headerShown: false }}
        />
      )}
      <Stack.Screen
        name="Register"
        component={Register}
        options={{
          title: 'Register',
          headerTitleAlign: 'center',
          headerBackVisible: false,
        }}
      />

      <Stack.Screen
        name="Login"
        component={Login}
        options={{
          title: 'Login',
          headerTitleAlign: 'center',
          headerBackVisible: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default AuthNavigator;
