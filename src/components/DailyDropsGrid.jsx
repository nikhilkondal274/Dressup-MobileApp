import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';


const DailyDropsGrid = ({
  products = [],
  onProductPress,
  onFavoritePress,
}) => {



  return (

    
    <View style={styles.container}>

      {/* Heading */}
      <Text style={styles.heading}>
        Daily Drops
      </Text>

      {/* Product Grid */}
      <View style={styles.grid}>

        {products.map((item) => (

          <TouchableOpacity
            key={item.id}
            style={styles.productCard}
            activeOpacity={0.9}
            onPress={() => onProductPress?.(item)}
          >

            {/* Image */}
            <View style={styles.imageContainer}>

              <Image
                source={item.image}
                style={styles.productImage}
                resizeMode="cover"
              />

              {/* Favourite */}
              <TouchableOpacity
                style={styles.favoriteButton}
                activeOpacity={0.7}
                onPress={() => onFavoritePress?.(item)}
              >
                <Text style={styles.heart}>
                  ♥
                </Text>
              </TouchableOpacity>

            </View>


            {/* Product Name */}
            <Text
              style={styles.productName}
              numberOfLines={1}
            >
              {item.name}
            </Text>


            {/* Price */}
            <Text style={styles.price}>
              {item.price}
            </Text>

          </TouchableOpacity>

        ))}

      </View>

    </View>
  );
};

export default DailyDropsGrid;


const styles = StyleSheet.create({

  container: {
    marginTop: 28,
    paddingHorizontal: 16,
    paddingBottom:120,
  },

  heading: {
    fontSize: 24,
    color: '#211E1B',
    marginBottom: 22,

    // fontFamily: 'CormorantGaramond-SemiBold',
  },


  /* ---------------- GRID ---------------- */

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 22,
  },


  /* ---------------- PRODUCT ---------------- */

  productCard: {
    width: '48%',
  },


  /* ---------------- IMAGE ---------------- */

  imageContainer: {
    width: '100%',
    aspectRatio: 0.92,

    borderRadius: 12,
    overflow: 'hidden',

    backgroundColor: '#E8DDCD',
  },

  productImage: {
    width: '100%',
    height: '100%',
  },


  /* ---------------- FAVORITE ---------------- */

  favoriteButton: {
    position: 'absolute',

    top: 9,
    right: 9,

    width: 22,
    height: 22,

    borderRadius: 11,

    backgroundColor: 'rgba(255,255,255,0.65)',

    justifyContent: 'center',
    alignItems: 'center',
  },

  heart: {
    fontSize: 11,
    color: '#FFFFFF',
  },


  /* ---------------- PRODUCT NAME ---------------- */

  productName: {
    marginTop: 8,

    fontSize: 14,
    color: '#28231F',

    // fontFamily: 'CormorantGaramond-Medium',
  },


  /* ---------------- PRICE ---------------- */

  price: {
    marginTop: 3,

    fontSize: 12,
    fontWeight: '700',

    color: '#005238',
  },

});