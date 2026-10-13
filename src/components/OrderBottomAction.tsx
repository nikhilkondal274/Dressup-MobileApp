import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

interface OrderBottomActionProps {
  oldPrice?: string;
  price?: string;
  onContinue?: () => void;
}

const OrderBottomAction: React.FC<OrderBottomActionProps> = ({
  oldPrice = '₹1,95,000',
  price = '₹1,85,000',
  onContinue,
}) => {


  return (
    <View style={styles.container}>

      {/* PRICE */}
      <View style={styles.priceContainer}>

        <Text style={styles.oldPrice}>
          {oldPrice}
        </Text>

        <Text style={styles.price}>
          {price}
        </Text>

      </View>


      {/* CONTINUE BUTTON */}
      <TouchableOpacity
        style={styles.continueButton}
        activeOpacity={0.85}
        onPress={onContinue}
      >
        <Text style={styles.continueText}>
          Continue
        </Text>
      </TouchableOpacity>

    </View>
  );

};

export default OrderBottomAction;


const styles = StyleSheet.create({

  container: {
    width: '100%',
    height: 82,

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 20,
    gap: 24,

    backgroundColor: '#FFFFFF',

    borderTopWidth: 1,
    borderTopColor: '#E5E1DC',
  },


  // =========================
  // PRICE
  // =========================

  priceContainer: {
    width: 70,
    justifyContent: 'center',
  },

  oldPrice: {
    fontSize: 11,
    lineHeight: 14,

    color: '#77736E',

    textDecorationLine: 'line-through',
  },

  price: {
    marginTop: 1,

    fontSize: 17,
    lineHeight: 21,

    fontWeight: '700',

    color: '#353535',
  },


  // =========================
  // BUTTON
  // =========================

  continueButton: {
    flex: 1,
    height: 52,

    borderRadius: 6,

    backgroundColor: '#084B3A',

    justifyContent: 'center',
    alignItems: 'center',
  },

  continueText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },

});