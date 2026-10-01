import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
} from 'react-native';
import Calndr from '../assets/Icons/Calndr.svg'

const OrderDetailsCard = ({
  orderId = '#CLTHR284736',
  orderDate = '07 Sep 2025, 04:32 PM',

  image = '',
  productName = 'Noor Bridal Lehnga',
  category = 'Bridal',
  productCode = 'AUR-BR-001',
  quantity = 1,
  productPrice = '₹1,85,000',

  paymentMethod = 'Online Payment',
  totalAmount = '₹1,95,000',
}) => {
  return (
    <View style={styles.container}>

      {/* ORDER INFO */}
      <View style={styles.orderHeader}>

        <View>
          <Text style={styles.smallLabel2}>
            Order ID
          </Text>

          <Text style={styles.orderId}>
            {orderId}
          </Text>
        </View>

        <View style={styles.dateSection}>

          <View style={styles.dateTitleRow}>
            
              <Calndr style={{marginLeft:6, marginTop:4}}/>
            

            <Text style={styles.smallLabel}>
              Order Date
            </Text>
          </View>

          <Text style={styles.orderDate}>
            {orderDate}
          </Text>

        </View>

      </View>


      <View style={styles.divider} />


      {/* PRODUCT */}
      <View style={styles.productRow}>

        <Image
          source={require('../assets/Images/Smlimg.png')}
          style={styles.productImage}
          resizeMode="cover"
        />

        <View style={styles.productDetails}>

          <Text
            style={styles.productName}
            numberOfLines={1}
          >
            {productName}
          </Text>

          <Text style={styles.category}>
            {category} · {productCode}
          </Text>

          <View style={styles.priceRow}>
            <Text style={styles.quantity}>
              Qty : {quantity}
            </Text>

            <Text style={styles.productPrice}>
              {productPrice}
            </Text>
          </View>

        </View>

      </View>


      <View style={styles.divider} />


      {/* PAYMENT METHOD */}
      <View style={styles.infoRow}>

        <Text style={styles.infoLabel}>
          Payment Method
        </Text>

        <View style={styles.paymentRight}>

          {/* Payment Icon */}
          <View style={styles.paymentIcon}>
            <View style={styles.paymentLine} />
          </View>

          <Text style={styles.paymentText}>
            {paymentMethod}
          </Text>

        </View>

      </View>


      {/* TOTAL */}
      <View style={styles.totalRow}>

        <Text style={styles.infoLabel}>
          Total Amount
        </Text>

        <Text style={styles.totalAmount}>
          {totalAmount}
        </Text>

      </View>

    </View>
  );
};

export default OrderDetailsCard;


const styles = StyleSheet.create({

  container: {
    marginHorizontal: 20,
    paddingHorizontal: 20,
    paddingVertical: 16,
    width:'320',
    backgroundColor: '#FFFFFF',

    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 12,
  },


  /* ORDER HEADER */

  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  smallLabel: {
    fontSize: 12,
    fontWeight: '400',
    color: '#777777',
    marginLeft:5,
  },
  smallLabel2: {
    fontSize: 12,
    fontWeight: '400',
    color: '#777777',
    
  },

  orderId: {
    marginTop: 2,

    fontSize: 12,
    fontWeight: '600',
    color: '#333333',
  },

  dateSection: {
    alignItems: 'flex-start',
  },

  dateTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  orderDate: {
    marginTop: 2,
    marginLeft: 27,

    fontSize: 12,
    fontWeight: '600',
    color: '#333333',
  },


  /* CALENDAR */

  calendarIcon: {
    width: 18,
    height: 17,
    marginRight: 8,

    
  },

  calendarTop: {
    position: 'absolute',

    top: 4,
    left: 0,
    right: 0,

    height: 1,
    backgroundColor: '#777',
  },


  /* DIVIDER */

  divider: {
    height: 1,
    backgroundColor: '#E8E8E8',

    marginVertical: 12,
  },


  /* PRODUCT */

  productRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  productImage: {
    width: 100,
    height: 80,

    borderRadius: 5,
  },

  productDetails: {
    flex: 1,
    marginLeft:12
  },

  productName: {
    fontSize: 20,
    fontWeight: '500',
    color: '#151515',

    // If you have your luxury font:
    // fontFamily: 'CormorantGaramond-SemiBold',
  },

  category: {
    marginTop: 3,

    fontSize: 12,
    fontWeight: '400',
    color: '#D67C00',
  },

  priceRow: {
    marginTop: 12,

    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  quantity: {
    fontSize: 13,
    color: '#222222',
  },

  productPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333333',
  },


  /* PAYMENT */

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  infoLabel: {
    fontSize: 14,
    fontWeight: '400',
    color: '#5F5F66',
  },

  paymentRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  paymentIcon: {
    width: 20,
    height: 14,

    marginRight: 7,

    borderWidth: 1.5,
    borderColor: '#00A63C',
    borderRadius: 2,

    justifyContent: 'center',
  },

  paymentLine: {
    height: 1.5,
    backgroundColor: '#00A63C',
  },

  paymentText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#3C3C3C',
  },


  /* TOTAL */

  totalRow: {
    marginTop: 22,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  totalAmount: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333333',
  },

});