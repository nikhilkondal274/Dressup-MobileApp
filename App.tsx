import { StyleSheet, Text, View } from 'react-native'
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import SplashScreen from './src/screens/SplashScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import OnboardingScreen2 from './src/screens/OnboardingScreen2';
import OnboardingScreen3 from './src/screens/OnboardingScreen3';
import WelcomeScreen from './src/screens/WelcomeScreen';
import AddNumber from './src/screens/AddNumber';
import OtpScreen from './src/screens/OtpScreen';
import BottomTabNavigator from './src/navigations/BottomTabNavigator';  
import CatalogScreen from './src/screens/CatalogScreen';
import ProductDetailsScreen from'./src/screens/ProductDetailsScreen';
import OrderSummary from'./src/screens/OrderSummary';
import AddFamilyMemberScreen from './src/screens/AddFamilyMemberScreen';
import PaymentScreen from './src/screens/PaymentScreen';
import OrderSuccessScreen from './src/screens/OrderSuccessScreen';
import NotificationScreen from './src/screens/NotificationScreen';
import CartScreen from './src/screens/CartScreen';
import MeasurementScreen from './src/screens/MeasurementScreen';
import OrderHistory from './src/screens/OrderHistory';
import SettingsScreen from './src/screens/SettingsScreen';

import React from 'react' 

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <NavigationContainer >
      <Stack.Navigator screenOptions={{headerShown: false,}} >
        <Stack.Screen name="Splash" component={SplashScreen}  />
        <Stack.Screen name="OnboardingScreen" component={OnboardingScreen}  />
        <Stack.Screen name="OnboardingScreen2" component={OnboardingScreen2}  />
        <Stack.Screen name="OnboardingScreen3" component={OnboardingScreen3}  />
        <Stack.Screen name="WelcomeScreen" component={WelcomeScreen}  />
        <Stack.Screen name="AddNumber" component={AddNumber}  />
        <Stack.Screen name="OtpScreen" component={OtpScreen}  />
        <Stack.Screen name="CatalogScreen" component={CatalogScreen}  />
        <Stack.Screen name="MainTabs" component={BottomTabNavigator} options={{ headerShown: false }}/>
        <Stack.Screen name="ProductDetailsScreen" component={ProductDetailsScreen}  />
        <Stack.Screen name="OrderSummary" component={OrderSummary}  />
        <Stack.Screen name="AddFamilyMemberScreen" component={AddFamilyMemberScreen} options={{  headerShown: false,}}/>
        <Stack.Screen name="PaymentScreen" component={PaymentScreen} options={{  headerShown: false,}}/>
        <Stack.Screen name="OrderSuccessScreen" component={OrderSuccessScreen} options={{  headerShown: false,}}/>
        <Stack.Screen name="NotificationScreen" component={NotificationScreen}  />
        <Stack.Screen name="CartScreen" component={CartScreen}  />
        <Stack.Screen name="MeasurementScreen" component={MeasurementScreen}  />
        <Stack.Screen name="OrderHistory" component={OrderHistory}  />
        <Stack.Screen name="SettingsScreen" component={SettingsScreen}  />
      </Stack.Navigator>
    </NavigationContainer>
  )
}


export default App
