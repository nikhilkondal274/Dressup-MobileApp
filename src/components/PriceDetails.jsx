import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';


const PriceDetails = ({

  mrp = '₹1,95,000',
  fees = '₹25',
  discount = '₹10000',
  totalAmount = '₹1,85,000',

  showHeading = true,
  backgroundColor = '#F7F8F5',

  collapsible = false,
  defaultExpanded = true,

}) => {

  const [isExpanded, setIsExpanded] = useState(defaultExpanded);


  return (
    <View style={styles.container}>

      {/* ================= HEADING ================= */}

      {showHeading && (
        <Text style={styles.heading}>
          Price Details
        </Text>
      )}


      {/* ================= COLLAPSED ================= */}

      {collapsible && !isExpanded && (

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => setIsExpanded(true)}
          style={[
            styles.collapsedBox,
            { backgroundColor },
          ]}
        >

          <View style={styles.collapsedLeft}>

            <Text style={styles.collapsedTitle}>
              Total Amount
            </Text>

            <Text style={styles.arrow}>
             ⌄
            </Text>

          </View>


          <Text style={styles.collapsedPrice}>
            {totalAmount}
          </Text>

        </TouchableOpacity>

      )}


      {/* ================= EXPANDED ================= */}

      {(!collapsible || isExpanded) && (

        <View
          style={[
            styles.card,
            { backgroundColor },
          ]}
        >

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

            <View style={styles.totalLeft}>

              <Text style={styles.totalLabel}>
                Total Amount
              </Text>


              {/* UP ARROW ONLY IF COLLAPSIBLE */}

              {collapsible && (

                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => setIsExpanded(false)}
                  style={styles.arrowButton}
                >

                  <Text style={styles.arrow}>
                    ⌃
                  </Text>

                </TouchableOpacity>

              )}

            </View>


            <Text style={styles.totalAmount}>
              {totalAmount}
            </Text>

          </View>

        </View>

      )}

    </View>
  );
};


export default PriceDetails;



const styles = StyleSheet.create({

  container: {
    paddingHorizontal: 24,

    borderTopWidth: 1,
    borderTopColor: '#E8E5E0',

    paddingTop: 20,
  },


  // ================= HEADING =================

  heading: {
    fontSize: 26,
    lineHeight: 34,

    fontFamily: 'serif',

    color: '#111111',

    marginBottom: 18,
  },


  // ================= CARD =================

  card: {
    borderRadius: 9,

    paddingHorizontal: 16,
    paddingVertical: 18,
  },


  // ================= ROW =================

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


  // ================= DIVIDER =================

  divider: {
    height: 1,

    backgroundColor: '#E4E0DB',

    marginTop: -2,
    marginBottom: 14,
  },


  // ================= TOTAL =================

  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  totalLeft: {
    flexDirection: 'row',
    alignItems: 'center',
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


  // ================= COLLAPSED =================

  collapsedBox: {
    width: '100%',
    height: 72,

    borderRadius: 14,

    paddingHorizontal: 20,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  collapsedLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  collapsedTitle: {
    fontSize: 18,
    fontWeight: '500',

    color: '#064BFF',
  },

  collapsedPrice: {
    fontSize: 20,
    fontWeight: '700',

    color: '#064BFF',
  },


  // ================= ARROW =================

  arrowButton: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  arrow: {
    fontSize: 24,

    color: '#064BFF',

    marginLeft: 16,
  },

});