import { SafeAreaProvider } from 'react-native-safe-area-context';
import SplashScreen from './src/screens/SplashScreen';
import RootNavigator from './src/app/RootNavigator';
import { enableScreens } from 'react-native-screens';
import { useEffect, useState } from 'react';
import { Provider } from 'react-redux';
import { store } from './src/redux/slices/store';
import Toaster from './src/components/thirdParty/Toaster';

function App() {
  enableScreens();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 3000);
  }, []);

  return (
    <SafeAreaProvider>
      <>
        <Provider store={store}>
          {isLoading ? <SplashScreen /> : <RootNavigator />}
        </Provider>
        <Toaster />
      </>
    </SafeAreaProvider>
  );
}

export default App;
