import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import DownArrow from '../assets/Icons/DownArrow.svg'
import COD from '../assets/Icons/COD.svg'



// Use your SVGs
// import CODIcon from '../assets/Icons/CODIcon.svg';
// import Arrow from '../assets/Icons/Arrow.svg';

interface CashOnDeliveryProps {
  fee?: string;
  defaultExpanded?: boolean;
  onPlaceOrder?: () => void;
}

const CashOnDelivery: React.FC<CashOnDeliveryProps> = ({
  fee = '₹250',
  defaultExpanded = true,
  onPlaceOrder,
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <TouchableOpacity
        style={styles.header}
        activeOpacity={0.8}
        onPress={() => setIsExpanded(!isExpanded)}
      >
        <View style={styles.headerLeft}>

          {/* Replace this with your COD SVG */}
          <COD width={22} height={22}/>

          <Text style={styles.headerTitle}>
            Cash on Delivery
          </Text>

        </View>

        {/* Replace with your Arrow SVG */}
        <DownArrow style={[
                    styles.arrow,
                    {
                      transform: [
                        { rotate: isExpanded ? '180deg' : '0deg' },
                      ],
                    },
                  ] as any} />

      </TouchableOpacity>


      {/* COLLAPSIBLE CONTENT */}
      {isExpanded && (
        <View style={styles.content}>

          <Text style={styles.description}>
            Due to handling cost, a nominal fee of{' '}
            <Text style={styles.fee}>
              {fee}
            </Text>
            {' '}will be charged for orders placed using this option.
            Avoid this fee by paying online now.
          </Text>


          {/* PLACE ORDER */}
          <TouchableOpacity
            style={styles.placeOrderButton}
            activeOpacity={0.85}
            onPress={onPlaceOrder}
          >
            <Text style={styles.placeOrderText}>
              Place Order
            </Text>
          </TouchableOpacity>

        </View>
      )}

    </View>
  );
};

export default CashOnDelivery;


const styles = StyleSheet.create({

  container: {
    marginHorizontal: 24,
    marginVertical: 4,

    backgroundColor: '#FAFAFA',

    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 14    ,

    overflow: 'hidden',
  },


  /* HEADER */

  header: {
    height: 60,

    paddingHorizontal: 16,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  headerTitle: {
    marginLeft: 10,

    fontSize: 15,
    fontWeight: '600',
    color: '#111111',
  },


  /* TEMP ICON */

  iconBox: {
    width: 26,
    height: 26,

    justifyContent: 'center',
    alignItems: 'center',
  },

  icon: {
    fontSize: 20,
    color: '#111111',
  },


  /* ARROW */

  arrow: {
    fontSize: 32,
    lineHeight: 32,
    color: '#111111',
  },


  /* CONTENT */

  content: {
    marginHorizontal: 16,
    marginBottom: 16,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
  },


  /* DESCRIPTION */

  description: {
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 24,
    color: '#77736F',
  },

  fee: {
    fontWeight: '700',
    color: '#696561',
  },


  /* BUTTON */

  placeOrderButton: {
    height: 46,

    marginTop: 20,

    backgroundColor: '#064839',

    borderRadius: 7,

    justifyContent: 'center',
    alignItems: 'center',
  },

  placeOrderText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#FFFFFF',
  },

});