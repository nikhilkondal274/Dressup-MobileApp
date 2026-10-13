import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Scissors from '../assets/Icons/Scissors.svg';
import LeftArrow from '../assets/Icons/LeftArrow.svg';

export interface ActiveOrderBannerProps {
  orderName?: string;
  onPress?: () => void;
}

const ActiveOrderBanner: React.FC<ActiveOrderBannerProps> = ({
  orderName = 'Noor Bridal Lehnga',
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={0.8}
      onPress={onPress}
    >
      {/* LEFT ICON */}
      <Scissors width={22} height={22} />

      {/* CENTER CONTENT */}
      <View style={styles.content}>
        <Text style={styles.heading}>
          Looking for your active order?
        </Text>

        <Text style={styles.description}>
          {orderName} is being stitched. Track it in Account.
        </Text>
      </View>

      {/* RIGHT ARROW */}
      <LeftArrow width={20} height={20} />
    </TouchableOpacity>
  );
};

export default ActiveOrderBanner;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#EAF0EC',
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 14,
  },
  content: {
    flex: 1,
    marginHorizontal: 16,
  },
  heading: {
    fontSize: 14,
    fontWeight: '600',
    color: '#004D35',
    marginBottom: 6,
  },
  description: {
    fontSize: 11,
    color: '#77736D',
    lineHeight: 18,
  },
});
