import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import Done from '../assets/Icons/Done.svg';
import OrderDetailsCard from '../components/OrderDetailsCard';
import OrderStatusBanner from '../components/OrderStatusBanner';
import OrderSuccessButtons from '../components/OrderSuccessButtons';

const OrderSuccessScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={['top', 'bottom']}
    >

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >

        {/* SUCCESS SECTION */}
        <View style={styles.successSection}>

          <Done
            
          />

          <Text style={styles.title}>
            Order Booked Successfully!
          </Text>

          <Text style={styles.description}>
            Your order has been confirmed and is now being{'\n'}
            prepared for dispatch
          </Text>

        </View>


        {/* ORDER DETAILS */}
        <View style={styles.section}>
          <OrderDetailsCard />
        </View>


        {/* ORDER STATUS */}
        <View style={styles.section}>
          <OrderStatusBanner />
        </View>


        {/* BUTTONS */}
        <View style={styles.buttonSection}>
          <OrderSuccessButtons
            onBackHome={() => navigation.navigate('MainTabs')}
            onTrackOrder={() => navigation.navigate('OrderHistory')}
          />
        </View>

      </ScrollView>

    </SafeAreaView>
  );
};

export default OrderSuccessScreen;


const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  scrollView: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  scrollContent: {
    paddingTop: 5,
    paddingBottom: 30,
  },


  /* SUCCESS */

  successSection: {
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 26,
  },

  title: {
    marginTop: 10,

    fontSize: 27,
    fontWeight: '500',
    color: '#201B19',
    textAlign: 'center',
  },

  description: {
    marginTop: 12,

    fontSize: 14,
    fontWeight: '400',
    lineHeight: 22,

    color: '#77716F',
    textAlign: 'center',
  },


  /* COMPONENT SECTIONS */

  section: {
    width: '100%',
  },


  /* BUTTONS */

  buttonSection: {
    width: '100%',
    marginTop: 12,
  },

});