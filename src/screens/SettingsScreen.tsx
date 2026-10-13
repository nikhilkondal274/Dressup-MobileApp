import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import ProfileAccountCard from '../components/ProfileAccountCard';
import SettingsHeader from '../components/SettingsHeader';
import SettingsAccount from '../components/SettingsAccount';
import SettingsNotifications from '../components/SettingsNotifications';
import SettingsPrivacy from '../components/SettingsPrivacy';
import SettingsPreferences from '../components/SettingsPreferences';
import SettingsHelpLegal from '../components/SettingsHelpLegal';
import SettingsFooter from '../components/SettingsFooter';

const SettingsScreen: React.FC = () => {
  const navigation = useNavigation<any>();

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out of your account?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: () => {
            navigation.reset({
              index: 0,
              routes: [{ name: 'WelcomeScreen' }],
            });
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView
      style={styles.container}
      edges={['top', 'bottom']}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <SettingsHeader />

        <View style={styles.profileCardWrapper}>
          <ProfileAccountCard
            name="Priya Sharma"
            email="priya.sharma@gmail.com"
            initial="P"
            onSharePress={() => {}}
          />
        </View>

        <SettingsAccount
          onPersonalPress={() => {
            navigation.navigate('AddFamilyMemberScreen');
          }}
          onAddressPress={() => {
            navigation.navigate('OrderSummary');
          }}
          onPaymentPress={() => {
            navigation.navigate('PaymentScreen');
          }}
        />

        <SettingsNotifications />

        <SettingsPrivacy
          onSecurityPress={() => {}}
          onMeasurementPress={() => {
            navigation.navigate('MeasurementScreen');
          }}
          onDownloadPress={() => {}}
          onDeletePress={() => {}}
        />

        <SettingsPreferences
          onLanguagePress={() => {}}
          onCurrencyPress={() => {}}
          onMeasurementPress={() => {
            navigation.navigate('MeasurementScreen');
          }}
        />

        <SettingsHelpLegal
          onContactPress={() => {}}
          onReturnsPress={() => {}}
          onPrivacyPress={() => {}}
          onTermsPress={() => {}}
        />

        <SettingsFooter onSignOut={handleSignOut} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF9F5',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  profileCardWrapper: {
    marginHorizontal: 20,
    marginTop: 8,
  },
});
