import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import BackArrow from '../assets/Icons/BackArrow.svg';

export interface CartHeaderProps {
  navigation?: any;
  itemCount?: number;
  totalPrice?: number;
  title?: string;
  description?: string;
  backTitle?: string;
}

const CartHeader: React.FC<CartHeaderProps> = ({
  navigation,
  itemCount = 0,
  totalPrice = 0,
  title = 'Your cart',
  description,
  backTitle = 'Back',
}) => {
  const formatPrice = (value: number) => `₹${value.toLocaleString('en-IN')}`;

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backRow}
        onPress={() => navigation?.goBack?.()}
        activeOpacity={0.7}
      >
        <BackArrow width={20} height={20} />
        <Text style={styles.backText}>{backTitle}</Text>
      </TouchableOpacity>

      <Text style={styles.heading}>{title}</Text>

      <Text style={styles.subheading}>
        {description
          ? description
          : `${itemCount} ${itemCount === 1 ? 'item' : 'items'}. ${formatPrice(totalPrice)}`
        }
      </Text>
    </View>
  );
};

export default CartHeader;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingTop: 16,
    paddingBottom: 14,
    backgroundColor: '#FFFFFF',
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
    gap: 10,
    left: -6,
  },
  backText: {
    fontSize: 14,
    color: '#77736E',
  },
  heading: {
    fontSize: 34,
    fontFamily: 'serif',
    color: '#25211F',
    marginBottom: 8,
  },
  subheading: {
    fontSize: 15,
    color: '#77736E',
  },
});
