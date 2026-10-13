import React from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';





interface DailyDropsProps {
  products?: any[];
  onSeeAllPress?: () => void;
  onProductPress?: (item: any) => void;
  onFavoritePress?: (item: any) => void;
}

const DailyDrops: React.FC<DailyDropsProps> = ({
  products = [],
  onSeeAllPress,
  onProductPress,
  onFavoritePress,
}) => {

  const renderProduct = ({ item }: { item: any }) => {
    return (
      <TouchableOpacity
        style={styles.productCard}
        activeOpacity={0.9}
        onPress={() => onProductPress?.(item)}
      >

        {/* Product Image */}
        <View style={styles.imageContainer}>

          <Image
            source={item.image}
            style={styles.productImage}
            resizeMode="cover"
          />

          {/* AI FIT Badge */}
          {item.aiFit && (
            <View style={styles.aiBadge}>
              <Text style={styles.aiText}>
                AI FIT
              </Text>
            </View>
          )}

          {/* Favourite */}
          <TouchableOpacity
            style={styles.favoriteButton}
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
    );
  };


  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>

        <Text style={styles.heading}>
          Daily Drops
        </Text>

        <TouchableOpacity
          onPress={onSeeAllPress}
          activeOpacity={0.7}
        >
          <Text style={styles.seeAll}>
            SEE ALL
          </Text>
        </TouchableOpacity>

      </View>


      {/* Products */}
      <FlatList
        style={styles.proDct}
        data={products}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderProduct}
        contentContainerStyle={styles.listContent}
      />

    </View>
  );
};

export default DailyDrops;


const styles = StyleSheet.create({

  container: {
    marginTop: 24,
  },

  proDct:{
    marginLeft:-12,
  },

  // Header

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    paddingHorizontal: 20,
    marginBottom: 20,
    marginTop: 24,
  },

  heading: {
    fontSize: 24,
    color: '#211E1B',
    fontFamily:"serif",

    // Add your luxury font
    // fontFamily: 'CormorantGaramond-SemiBold',
  },

  seeAll: {
    fontSize: 13,
    fontWeight: '700',
    color: '#004D35',
  },


  // Product List

  listContent: {
    paddingLeft: 30,
    paddingRight: 30,
  },

  productCard: {
    width: 160,
    marginRight: -4,
  },


  // Image

  imageContainer: {
    width: '140',
    height: 178,

    borderRadius: 18,
    overflow: 'hidden',

    backgroundColor: '#E7DDCE',

    position: 'relative',
  },

  productImage: {
    width: '100%',
    height: '100%',
  },


  // AI FIT

  aiBadge: {
    position: 'absolute',
    top: 15,
    left: 15,

    backgroundColor: '#004D35',

    paddingHorizontal: 9,
    paddingVertical: 4,

    borderRadius: 12,
  },

  aiText: {
    color: '#FFFFFF',
    fontSize: 7,
    fontWeight: '500',
    letterSpacing: 0.5,
  },


  // Favourite

  favoriteButton: {
    position: 'absolute',
    top: 14,
    right: 14,

    width: 24,
    height: 24,

    borderRadius: 14,

    backgroundColor: 'rgba(255,255,255,0.55)',

    justifyContent: 'center',
    alignItems: 'center',
  },

  heart: {
    fontSize: 12,
    color: '#3f1f1f',
  },


  // Product Details

  productName: {
    marginTop: 11,
    paddingRight:16,
    fontSize: 14,
    color: '#24211E',
    fontFamily: 'serif',
  },

  price: {
    marginTop: 2,

    fontSize: 14,
    fontWeight: '700',
    color: '#005238',
  },

});