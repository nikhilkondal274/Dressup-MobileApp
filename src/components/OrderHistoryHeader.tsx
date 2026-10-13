import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import BackArrow from '../assets/Icons/BackArrow.svg';

export interface OrderHistoryHeaderProps {
  orderCount?: number;
  backTitle?: string;
}

const OrderHistoryHeader: React.FC<OrderHistoryHeaderProps> = ({
  orderCount = 3,
  backTitle = 'Back',
}) => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      {/* BACK BUTTON */}
      <TouchableOpacity
        style={styles.backRow}
        onPress={() => navigation?.goBack?.()}
        activeOpacity={0.7}
      >
        <BackArrow width={20} height={20} />
        <Text style={styles.backText}>{backTitle}</Text>
      </TouchableOpacity>

      {/* HEADING */}
      <Text style={styles.heading}>
        Order history
      </Text>

      {/* DESCRIPTION */}
      <Text style={styles.description}>
        {orderCount} past orders, made for your special moments.
      </Text>
    </View>
  );
};

export default OrderHistoryHeader;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FAF9F5',
    paddingHorizontal: 20,
    paddingTop: 42,
    paddingBottom: 15,
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    gap: 10,
    left: -8,
  },
  backText: {
    fontSize: 14,
    color: '#77736E',
  },
  heading: {
    fontSize: 32,
    fontFamily: 'serif',
    color: '#24211E',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#777777',
  },
});
