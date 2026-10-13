import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import OrderBox from '../assets/Icons/OrderBox.svg';

export interface OrderItem {
  id: string;
  placedDate: string;
  placedAt?: string;
  productName: string;
  description: string;
  deliveredDate: string;
  madeFor: string;
  price: string;
}

export interface CompletedOrderCardProps {
  order: OrderItem;
  onViewDetails?: (order: OrderItem) => void;
  onReorder?: (order: OrderItem) => void;
}

const CompletedOrderCard: React.FC<CompletedOrderCardProps> = ({
  order,
  onViewDetails,
  onReorder,
}) => {
  return (
    <View style={styles.card}>
      {/* ORDER HEADER */}
      <View style={styles.orderHeader}>
        <View>
          <Text style={styles.orderId}>
            #{order.id}
          </Text>

          <Text style={styles.placedDate}>
            Placed {order.placedDate}
          </Text>
        </View>

        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>
            ✓ Delivered
          </Text>
        </View>
      </View>

      <View style={styles.divider} />

      {/* PRODUCT DETAILS */}
      <View style={styles.productRow}>
        <View style={styles.productIcon}>
          <OrderBox width={21} height={21} />
        </View>

        <View style={styles.productInfo}>
          <Text style={styles.productName}>
            {order.productName}
          </Text>

          <Text style={styles.productDescription}>
            {order.description}
          </Text>
        </View>
      </View>

      {/* DELIVERY + PRICE */}
      <View style={styles.detailsRow}>
        <View>
          <Text style={styles.deliveryText}>
            Delivered {order.deliveredDate}
          </Text>

          <Text style={styles.madeFor}>
            Made for {order.madeFor}
          </Text>
        </View>

        <Text style={styles.price}>
          {order.price}
        </Text>
      </View>

      {/* ACTION BUTTONS */}
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.detailsButton}
          activeOpacity={0.8}
          onPress={() => onViewDetails?.(order)}
        >
          <Text style={styles.detailsButtonText}>
            View details
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.reorderButton}
          activeOpacity={0.8}
          onPress={() => onReorder?.(order)}
        >
          <Text style={styles.reorderButtonText}>
            Reorder
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CompletedOrderCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F1D2A7',
    borderRadius: 11,
    padding: 12,
    marginBottom: 13,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderId: {
    fontSize: 11,
    fontWeight: '700',
    color: '#242424',
  },
  placedDate: {
    fontSize: 10,
    color: '#888888',
    marginTop: 4,
  },
  statusBadge: {
    backgroundColor: '#EAF2ED',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  statusText: {
    fontSize: 10,
    color: '#004D35',
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#EEEAE5',
    marginVertical: 12,
  },
  productRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  productIcon: {
    width: 42,
    height: 42,
    borderRadius: 7,
    backgroundColor: '#F7F3EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 17,
    fontFamily: 'serif',
    color: '#24211E',
  },
  productDescription: {
    fontSize: 10,
    color: '#888888',
    marginTop: 4,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
  },
  deliveryText: {
    fontSize: 10,
    color: '#888888',
  },
  madeFor: {
    fontSize: 10,
    color: '#888888',
    marginTop: 5,
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: '#242424',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },
  detailsButton: {
    flex: 1,
    height: 43,
    borderWidth: 1,
    borderColor: '#F0C18B',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailsButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#004D35',
  },
  reorderButton: {
    flex: 1,
    height: 43,
    backgroundColor: '#103D2F',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  reorderButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
