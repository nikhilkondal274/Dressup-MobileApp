import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export interface CartPriceDetailsProps {
  itemCount?: number;
  subtotal?: number;
  shipping?: number;
}

const CartPriceDetails: React.FC<CartPriceDetailsProps> = ({
  itemCount = 0,
  subtotal = 0,
  shipping = 0,
}) => {
  const totalAmount = subtotal + shipping;

  const formatPrice = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  return (
    <View style={styles.container}>
      {/* HEADING */}
      <Text style={styles.heading}>
        Price details
      </Text>

      <View style={styles.priceCard}>
        {/* SUBTOTAL */}
        <View style={styles.row}>
          <Text style={styles.label}>
            Subtotal · {itemCount} {itemCount === 1 ? 'item' : 'items'}
          </Text>

          <Text style={styles.value}>
            {formatPrice(subtotal)}
          </Text>
        </View>

        {/* SHIPPING */}
        <View style={styles.row}>
          <Text style={styles.label}>
            Shipping
          </Text>

          <Text style={styles.shippingText}>
            {shipping === 0
              ? 'Complimentary'
              : formatPrice(shipping)}
          </Text>
        </View>

        {/* DIVIDER */}
        <View style={styles.divider} />

        {/* TOTAL AMOUNT */}
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>
            Total amount
          </Text>

          <Text style={styles.totalValue}>
            {formatPrice(totalAmount)}
          </Text>
        </View>

        {/* FOOTER NOTE */}
        <Text style={styles.footerText}>
          Inclusive of all taxes. No additional fees.
        </Text>
      </View>
    </View>
  );
};

export default CartPriceDetails;

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
  },
  heading: {
    fontSize: 24,
    fontFamily: 'serif',
    color: '#25211F',
    marginBottom: 18,
  },
  priceCard: {
    backgroundColor: '#F5F1E9',
    borderRadius: 15,
    paddingHorizontal: 18,
    paddingVertical: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    color: '#77736E',
  },
  value: {
    fontSize: 13,
    fontWeight: '600',
    color: '#25211F',
  },
  shippingText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#004D35',
  },
  divider: {
    height: 1,
    backgroundColor: '#EAE5DE',
    marginBottom: 12,
    marginTop: 12,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: '800',
    color: '#25211F',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#25211F',
  },
  footerText: {
    fontSize: 11,
    color: '#77736E',
    marginTop: 8,
  },
});
