import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

interface CashbackOfferProps {
  cashback?: string;
  description?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const CashbackOffer: React.FC<CashbackOfferProps> = ({
  cashback = '5% cashback',
  description = 'Claim now with payment offers',
  leftIcon,
  rightIcon,
}) => {


  return (
    <View style={styles.container}>

      {/* LEFT CONTENT */}
      <View style={styles.content}>
        <Text style={styles.cashback}>
          {cashback}
        </Text>

        <Text style={styles.description}>
          {description}
        </Text>
      </View>

      {/* PAYMENT ICONS */}
      <View style={styles.icons}>
        {leftIcon}
        {rightIcon}
      </View>

    </View>
  );
};

export default CashbackOffer;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 24,
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#D9FCE1',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop:16,
  },

  content: {
    flex: 1,
  },

  cashback: {
    fontSize: 16,
    fontWeight: '700',
    color: '#009B2C',
    marginBottom: 4,
  },

  description: {
    fontSize: 14,
    fontWeight: '400',
    color: '#009B2C',
  },

  icons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 0,
  },
});