import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';


const { width } = Dimensions.get('window');

const CARD_WIDTH = width * 0.54;
const CARD_GAP = 16;


interface PopularThisWeekProps {
  products?: any[];
  onProductPress?: (item: any) => void;
}

const PopularThisWeek: React.FC<PopularThisWeekProps> = ({
  products = [],
  onProductPress,
}) => {

  const [activeIndex, setActiveIndex] = useState(0);


  const handleScroll = (event: any) => {

    const scrollX = event.nativeEvent.contentOffset.x;

    const index = Math.round(
      scrollX / (CARD_WIDTH + CARD_GAP)
    );

    setActiveIndex(index);
  };


  return (
    <View style={styles.container}>

      {/* ================= HEADER ================= */}

      <View style={styles.header}>

        <Text style={styles.heading}>
          Popular This Week
        </Text>


        {/* Pagination Dots */}

        <View style={styles.pagination}>

          {products.slice(0, 4).map((_, index) => (

            <View
              key={index}
              style={[
                styles.dot,
                activeIndex === index && styles.activeDot,
              ]}
            />

          ))}

        </View>

      </View>


      {/* ================= PRODUCTS ================= */}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}

        snapToInterval={CARD_WIDTH + CARD_GAP}
        decelerationRate="fast"

        onScroll={handleScroll}
        scrollEventThrottle={16}

        contentContainerStyle={styles.productList}
      >

        {products.map((item) => (

          <TouchableOpacity
            key={item.id}
            style={styles.card}
            activeOpacity={0.9}
            onPress={() => onProductPress?.(item)}
          >

            {/* PRODUCT IMAGE */}

            <Image
              source={item.image}
              style={styles.productImage}
              resizeMode="cover"
            />


            {/* PRODUCT INFO */}

            <View style={styles.productInfo}>

              <Text
                style={styles.designer}
                numberOfLines={1}
              >
                {item.designer}
              </Text>


              <Text
                style={styles.productName}
                numberOfLines={1}
              >
                {item.name}
              </Text>


              <Text style={styles.price}>
                {item.price}
              </Text>

            </View>

          </TouchableOpacity>

        ))}

      </ScrollView>

    </View>
  );
};


export default PopularThisWeek;


const styles = StyleSheet.create({

  container: {
    backgroundColor: '#FFFDF9',

    paddingTop: 27,
    
  },


  /* ================= HEADER ================= */

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    paddingHorizontal: 24,

    marginBottom: 20,
  },


  heading: {
    fontSize: 22,
    lineHeight: 34,
    fontFamily:"serif",
    color: '#211E1B',
  },


  /* DOTS */

  pagination: {
    flexDirection: 'row',
    alignItems: 'center',

    gap: 8,
  },


  dot: {
    width: 8,
    height: 8,

    borderRadius: 4,

    backgroundColor: '#E4E3E0',
  },


  activeDot: {
    width: 14,
    height: 14,

    borderRadius: 7,

    backgroundColor: '#CE8917',
  },


  /* ================= PRODUCT LIST ================= */

  productList: {
    paddingHorizontal: 20,

    gap: CARD_GAP,
  },


  /* ================= CARD ================= */

  card: {
    width: 180,

    backgroundColor: '#FFFFFF',

    borderRadius: 14,

    overflow: 'hidden',

    borderWidth: 1,
    borderColor: '#E9E5DF',
  },


  /* IMAGE */

  productImage: {
    width: '180',
    height: 160,
    backgroundColor: '#EEEAE4',
  },


  /* INFO */

  productInfo: {
    paddingHorizontal: 17,
    paddingTop: 18,
    paddingBottom: 17,
  },


  designer: {
    fontSize: 10,

    fontWeight: '500',

    color: '#CB8212',

    textTransform: 'uppercase',

    marginBottom: 8,
  },


  productName: {
    fontSize: 18,
    lineHeight: 24,
    fontFamily:"serif",
    color: '#211E1B',

    marginBottom: 14, 
  },


  price: {
    fontSize: 18,

    fontWeight: '400',

    color: '#064B3B',
  },

});