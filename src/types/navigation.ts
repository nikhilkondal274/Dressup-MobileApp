import { NavigatorScreenParams } from '@react-navigation/native';

export type MainTabParamList = {
  Explore: undefined;
  Catalog: undefined;
  AIMeasurement: undefined;
  Family: undefined;
  Account: undefined;
};

export type RootStackParamList = {
  Splash: undefined;
  OnboardingScreen: undefined;
  OnboardingScreen2: undefined;
  OnboardingScreen3: undefined;
  WelcomeScreen: undefined;
  AddNumber: undefined;
  OtpScreen: undefined;
  CatalogScreen: undefined;
  MainTabs: NavigatorScreenParams<MainTabParamList> | undefined;
  ProductDetailsScreen: { product?: any } | undefined;
  OrderSummary: { quantity?: number; totalPrice?: number; cartItems?: any[] } | undefined;
  AddFamilyMemberScreen: undefined;
  PaymentScreen: undefined;
  OrderSuccessScreen: undefined;
  // Future / ported screens:
  NotificationScreen?: undefined;
  CartScreen?: undefined;
  MeasurementScreen?: undefined;
  OrderHistory?: undefined;
  SettingsScreen?: undefined;
  CoupleCollection?: undefined;
  Notifications?: undefined;
  Account?: undefined;
  Cart?: undefined;
  Measurements?: undefined;
  Settings?: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
