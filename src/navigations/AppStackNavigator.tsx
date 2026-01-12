// navigations/AppStackNavigator.tsx
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainAppNavigator from './MainAppNavigator';
import ProductDetails from '../screens/ProductDetails';
import Notifications from '../screens/Notifications';
import ShippingAddress from '../screens/ShippingAddress';
import Payment from '../screens/Payment';
import ThankYou from '../screens/ThankYou';

const Stack = createNativeStackNavigator();

const AppStackNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Tabs"
        component={MainAppNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="ProductDetails" component={ProductDetails} />
      <Stack.Screen name="Notifications" component={Notifications} />
      <Stack.Screen name="Shipping" component={ShippingAddress} />
      <Stack.Screen name="Payment" component={Payment} />
      <Stack.Screen
        name="ThankYou"
        component={ThankYou}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default AppStackNavigator;
