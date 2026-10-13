import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

interface OrderSuccessButtonsProps {
  onTrackOrder?: () => void;
  onBackHome?: () => void;
}

const OrderSuccessButtons: React.FC<OrderSuccessButtonsProps> = ({
  onTrackOrder,
  onBackHome,
}) => {
  return (
    <View style={styles.container}>

      {/* TRACK ORDER */}
      <TouchableOpacity
        style={styles.trackButton}
        activeOpacity={0.85}
        onPress={onTrackOrder}
      >
        <Text style={styles.trackText}>
          Track Your Order
        </Text>

        <Text style={styles.arrow}>
          →
        </Text>
      </TouchableOpacity>


      {/* BACK TO HOME */}
      <TouchableOpacity
        style={styles.homeButton}
        activeOpacity={0.8}
        onPress={onBackHome}
      >
        <Text style={styles.homeText}>
          Back to Home
        </Text>
      </TouchableOpacity>

    </View>
  );
};

export default OrderSuccessButtons;


const styles = StyleSheet.create({

  container: {
    marginHorizontal: 20,
    marginTop: 24,
    marginBottom: 30,
    gap: 16,
  },


  /* TRACK ORDER */

  trackButton: {
    height: 48,
    width:'320',

    backgroundColor: '#0A4738',

    borderRadius: 8,

    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  trackText: {
    fontSize: 17,
    fontWeight: '400',
    color: '#FFFFFF',
  },

  arrow: {
    marginLeft: 14,

    fontSize: 26,
    fontWeight: '300',
    color: '#FFFFFF',
  },


  /* BACK HOME */

  homeButton: {
    height: 48,

    backgroundColor: '#FFFFFF',

    borderWidth: 1.5,
    borderColor: '#0A4738',

    borderRadius: 8,

    justifyContent: 'center',
    alignItems: 'center',
  },

  homeText: {
    fontSize: 17,
    fontWeight: '400',
    color: '#0A4738',
  },

});
