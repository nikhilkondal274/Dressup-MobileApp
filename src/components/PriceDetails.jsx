import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

const PriceDetails = ({
  mrp = '₹1,95,000',
  fees = '₹25',
  discount = '₹10000',
  totalAmount = '₹1,85,000',
}) => {
  return (
    <View style={styles.container}>

      {/* HEADING */}
      <Text style={styles.heading}>
        Price Details
      </Text>


      {/* PRICE CARD */}
      <View style={styles.card}>

        {/* MRP */}
        <View style={styles.row}>
          <Text style={styles.label}>
            MRP (incl. of all taxes)
          </Text>

          <Text style={styles.mrp}>
            {mrp}
          </Text>
        </View>


        {/* FEES */}
        <View style={styles.row}>
          <Text style={styles.label}>
            Fees
          </Text>

          <Text style={styles.value}>
            {fees}
          </Text>
        </View>


        {/* DISCOUNT */}
        <View style={styles.row}>
          <Text style={styles.label}>
            Discounts
          </Text>

          <Text style={styles.discount}>
            {discount}
          </Text>
        </View>


        {/* DIVIDER */}
        <View style={styles.divider} />


        {/* TOTAL */}
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>
            Total Amount
          </Text>

          <Text style={styles.totalAmount}>
            {totalAmount}
          </Text>
        </View>

      </View>

    </View>
  );
};

export default PriceDetails;


const styles = StyleSheet.create({

  container: {
    paddingHorizontal: 24,
    borderTopWidth: 1,
    borderTopColor: '#E8E5E0',
    paddingTop:20,
    
  },



  heading: {
    fontSize: 26,
    lineHeight: 34,

    fontFamily: 'serif',

    color: '#111111',

    marginBottom: 18,
  },




  card: {
    backgroundColor: '#F7F7F7',

    borderRadius: 9,

    paddingHorizontal: 16,
    paddingVertical: 18,
  },


  

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    marginBottom: 12,
  },

  label: {
    fontSize: 14,
    lineHeight: 22,

    color: '#66636A',
  },

  value: {
    fontSize: 14,
    lineHeight: 20,

    color: '#77736E',
  },


  mrp: {
    fontSize: 14,
    lineHeight: 22,

    fontWeight: '700',

    color: '#373737',
  },



  discount: {
    fontSize: 14,
    lineHeight: 20,

    color: '#00A51A',
  },



  divider: {
    height: 1,
    backgroundColor: '#E4E0DB',
    marginTop: -2,
    marginBottom: 14,
  },


  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },


  totalLabel: {
    fontSize: 17,
    lineHeight: 23,
    fontWeight: '700',
    color: '#484850',
  },


  totalAmount: {
    fontSize: 17,
    lineHeight: 23,
    fontWeight: '700',
    color: '#373737',
  },

});