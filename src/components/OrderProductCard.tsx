import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ImageSourcePropType,
} from 'react-native';

export interface OrderProductCardProps {
  image?: ImageSourcePropType;
  name?: string;
  category?: string;
  productCode?: string;
  rating?: string;
  discount?: string;
  oldPrice?: string;
  price?: string;
}

const OrderProductCard: React.FC<OrderProductCardProps> = ({
  image,
  name = 'Noor Bridal Lehnga',
  category = 'Bridal',
  productCode = 'AUR-BR-001',
  rating = '4.8',
  discount = '33%',
  oldPrice = '₹1,95,000',
  price = '₹1,85,000',
}) => {

  return (
    <View style={styles.card}>

      {/* PRODUCT IMAGE */}
      <Image
        source={image}
        style={styles.productImage}
        resizeMode="cover"
      />


      {/* PRODUCT DETAILS */}
      <View style={styles.details}>

        {/* NAME */}
        <Text
          style={styles.productName}
          numberOfLines={1}
        >
          {name}
        </Text>


        {/* CATEGORY */}
        <Text style={styles.category}>
          {category} · {productCode}
        </Text>


        {/* RATING */}
        <View style={styles.ratingRow}>

          <Text style={styles.rating}>
            {rating}
          </Text>

          <View style={styles.stars}>
            <Text style={styles.activeStar}>★</Text>
            <Text style={styles.activeStar}>★</Text>
            <Text style={styles.activeStar}>★</Text>
            <Text style={styles.activeStar}>★</Text>
            <Text style={styles.inactiveStar}>☆</Text>
          </View>

        </View>


        {/* PRICE SECTION */}
        <View style={styles.priceRow}>

          {/* DISCOUNT */}
          <View style={styles.discountArea}>

            <Text style={styles.discount}>
              upto {discount} off
            </Text>

            <Text style={styles.oldPrice}>
              {oldPrice}
            </Text>

          </View>


          {/* FINAL PRICE */}
          <View style={styles.priceBox}>
            <Text style={styles.price}>
              {price}
            </Text>
          </View>

        </View>

      </View>

    </View>
  );
};

export default OrderProductCard;


const styles = StyleSheet.create({

  card: {
    marginHorizontal: 20,
    padding: 9,
    borderWidth: 0.5,
    borderColor: '#E5A83C',
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop:24,
    marginBottom:24,
  },


  // =========================
  // IMAGE
  // =========================

  productImage: {
    width: 120,
    height: 108,
    borderRadius: 6,
  },


  // =========================
  // DETAILS
  // =========================

  details: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'center',
  },


  // =========================
  // PRODUCT NAME
  // =========================

  productName: {
    fontSize: 18,
    fontFamily: 'serif',
    color: '#111111',
  },


  // =========================
  // CATEGORY
  // =========================

  category: {
    marginTop: 2,
    fontSize: 12,
    color: '#C77B0A',
  },


  // =========================
  // RATING
  // =========================

  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',

    marginTop: 4,
  },

  rating: {
    fontSize: 13,
    fontWeight: '500',

    color: '#111111',

    marginRight: 7,
  },

  stars: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  activeStar: {
    fontSize: 16,
    lineHeight: 19,

    color: '#F5A500',

    marginRight: -1,
  },

  inactiveStar: {
    fontSize: 16,
    lineHeight: 19,

    color: '#BEBEBE',
  },


  // =========================
  // PRICE SECTION
  // =========================

  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',

    marginTop: 8,
  },

  discountArea: {
    marginRight: 12,
  },

  discount: {
    fontSize: 11,

    color: '#FF3B30',
  },

  oldPrice: {
    marginTop: 1,

    fontSize: 11,

    color: '#777777',

    textDecorationLine: 'line-through',
  },


  // =========================
  // PRICE BOX
  // =========================

  priceBox: {
    height: 30,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },

  price: {
    fontSize: 12,
    fontWeight: '700',
    color: '#404040',
  },

});