import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import OrderHistoryHeader from '../components/OrderHistoryHeader';
import ActiveOrderBanner from '../components/ActiveOrderBanner';
import CompletedOrders from '../components/CompletedOrders';
import { OrderItem } from '../components/CompletedOrderCard';

const OrderHistory: React.FC = () => {
  const navigation = useNavigation<any>();

  const orders: OrderItem[] = [
    {
      id: 'AURA-260618',
      placedDate: '18 Jun 2026',
      placedAt: '2026-06-18',
      productName: 'Gulab Silk Anarkali',
      description: 'Rose pink · Custom stitched · 1 item',
      deliveredDate: '02 Jul 2026',
      madeFor: 'Priya',
      price: '₹38,500',
    },
    {
      id: 'AURA-260212',
      placedDate: '12 Feb 2026',
      placedAt: '2026-02-12',
      productName: 'Mehtab Indo-Western Set',
      description: 'Ivory · Custom stitched · 1 item',
      deliveredDate: '26 Feb 2026',
      madeFor: 'Rajesh',
      price: '₹52,000',
    },
    {
      id: 'AURA-251104',
      placedDate: '04 Nov 2025',
      placedAt: '2025-11-04',
      productName: 'Saanjh Chanderi Suit',
      description: 'Sage green · Suit + dupatta · 2 items',
      deliveredDate: '18 Nov 2025',
      madeFor: 'Ananya',
      price: '₹24,000',
    },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <OrderHistoryHeader orderCount={orders.length} />

        <ActiveOrderBanner
          onPress={() => {
            navigation.navigate('OrderSummary');
          }}
        />

        <CompletedOrders
          orders={orders}
          onViewDetails={(order) => {
            navigation.navigate('OrderSummary', { order });
          }}
          onReorder={(order) => {
            navigation.navigate('ProductDetailsScreen', { order });
          }}
          onHelpPress={() => {
            // Can open help modal or contact atelier
          }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default OrderHistory;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF9F5',
  },
  scrollContent: {
    paddingBottom: 40,
  },
});
