import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CartHeader from '../components/CartHeader';
import SavedProfiles from '../components/SavedProfiles';
import MeasurementHistory, { MeasurementHistoryItem } from '../components/MeasurementHistory';

const MeasurementScreen: React.FC = () => {
  const navigation = useNavigation<any>();

  const measurementHistory: MeasurementHistoryItem[] = [
    {
      id: '1',
      date: '07 Sep 2026',
      description: 'Body scan · 6 measurements',
      isCurrent: true,
    },
    {
      id: '2',
      date: '18 Jun 2026',
      description: 'Tailor update · View record',
      isCurrent: false,
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.headerContainer}>
        <CartHeader
          navigation={navigation}
          title="Measurements"
          description="A personal fit for everyone you love."
        />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <SavedProfiles
          onAddProfile={() => {
            navigation.navigate('AddFamilyMemberScreen');
          }}
          onProfileSelect={(profile) => {
            // Can be used for state updates
          }}
        />

        <MeasurementHistory
          history={measurementHistory}
          onViewAll={() => {
            // View all history
          }}
          onRecordPress={(record) => {
            // Open selected measurement record
          }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default MeasurementScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  headerContainer: {
    marginHorizontal: 20,
    marginTop: 8,
  },
  scrollContent: {
    paddingBottom: 40,
  },
});
