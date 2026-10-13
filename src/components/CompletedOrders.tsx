import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Chat from '../assets/Icons/Chat.svg';
import CompletedOrderCard, { OrderItem } from './CompletedOrderCard';

export interface CompletedOrdersProps {
  orders?: OrderItem[];
  onViewDetails?: (order: OrderItem) => void;
  onReorder?: (order: OrderItem) => void;
  onHelpPress?: () => void;
}

const CompletedOrders: React.FC<CompletedOrdersProps> = ({
  orders = [],
  onViewDetails,
  onReorder,
  onHelpPress,
}) => {
  const [newestFirst, setNewestFirst] = useState(true);

  const sortedOrders = [...orders].sort((a, b) => {
    const dateA = a.placedAt ? new Date(a.placedAt).getTime() : 0;
    const dateB = b.placedAt ? new Date(b.placedAt).getTime() : 0;
    return newestFirst ? dateB - dateA : dateA - dateB;
  });

  return (
    <View style={styles.container}>
      {/* HEADING */}
      <View style={styles.header}>
        <Text style={styles.heading}>
          Completed orders
        </Text>

        <TouchableOpacity
          onPress={() => setNewestFirst(!newestFirst)}
          activeOpacity={0.7}
        >
          <Text style={styles.sortText}>
            {newestFirst ? 'Newest first ↓' : 'Oldest first ↑'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* ORDERS LIST */}
      {sortedOrders.map(order => (
        <CompletedOrderCard
          key={order.id}
          order={order}
          onViewDetails={onViewDetails}
          onReorder={onReorder}
        />
      ))}

      {/* HELP SECTION */}
      <TouchableOpacity
        style={styles.helpSection}
        activeOpacity={0.7}
        onPress={onHelpPress}
      >
        <Chat width={18} height={18} />
        <Text style={styles.helpText}>
          Need help with a past order?
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default CompletedOrders;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 20,
    backgroundColor: '#FAF9F5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  heading: {
    fontSize: 19,
    fontFamily: 'serif',
    color: '#24211E',
  },
  sortText: {
    fontSize: 11,
    color: '#004D35',
    fontWeight: '600',
  },
  helpSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 6,
  },
  helpText: {
    fontSize: 12,
    color: '#004D35',
  },
});
