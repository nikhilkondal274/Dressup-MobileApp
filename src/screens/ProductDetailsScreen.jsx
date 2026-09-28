import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import ColorSelector from '../components/ColorSelector';
import SizeSelector from '../components/SizeSelector';
import CraftsmanshipDetails from '../components/CraftsmanshipDetails';
import CustomerReviews from '../components/CustomerReviews';
import PopularThisWeek from '../components/PopularThisWeek';
import ProductBottomAction from '../components/ProductBottomAction';

// Replace these with your SVGs
import BackArrow from '../assets/Icons/BackArrow.svg';
import Heart from '../assets/Icons/Heart.svg';
import Catalog from '../assets/Icons/Catalog.svg';




const productColors = [
  {
    id: 1,
    name: 'Maroon',
    color: '#721426',
  },
  {
    id: 2,
    name: 'Navy Blue',
    color: '#192843',
  },
  {
    id: 3,
    name: 'Emerald Green',
    color: '#064B3B',
  },
  {
    id: 4,
    name: 'Blush Pink',
    color: '#E7BBC0',
  },
  {
    id: 5,
    name: 'Ivory',
    color: '#F3F0EA',
    light: true,
  },
  {
    id: 6,
    name: 'Mustard',
    color: '#CF8A19',
  },
];


const popularProducts = [
  {
    id: '1',
    designer: 'RITU KUMAR',
    name: 'Silver Gilded Lehenga',
    price: '₹55,000',
    image: require('../assets/Images/Lehnga1.png'),
  },
  {
    id: '2',
    designer: 'ANAMIKA KHANNA',
    name: 'Indo-Western Draped Saree',
    price: '₹38,500',
    image: require('../assets/Images/Lehnga2.png'),
  },
  {
    id: '3',
    designer: 'DRESSIDE',
    name: 'Royal Bridal Lehenga',
    price: '₹68,000',
    image: require('../assets/Images/Lehnga3.png'),
  },

  {
    id: '4',
    designer: 'DRESSIDE',
    name: 'Royal Bridal Lehenga',
    price: '₹68,000',
    image: require('../assets/Images/Lehnga1.png'),
  },
];




const ProductDetailsScreen = ({ route, navigation }) => {

  const product = route?.params?.product;

  const [selectedType, setSelectedType] = useState('ready');
  const [isFavorite, setIsFavorite] = useState(false);
  


  return (
    <SafeAreaView
      style={styles.container}
      edges={['top']}
    >

      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
      />


      {/* ================= HEADER ================= */}

      <View style={styles.header}>

       <TouchableOpacity
  style={styles.headerButton}
  activeOpacity={0.5}
  onPress={() => {
    console.log('BACK PRESSED');
    navigation.goBack();
  }}
>
  <BackArrow
    width={32}
    height={32}
    pointerEvents="none"
  />
</TouchableOpacity>


        <Text style={styles.logo}>
          LOGO
        </Text>


        <View style={styles.headerRight}>

          <TouchableOpacity
            style={styles.heartButton}
            activeOpacity={0.7}
            onPress={() => setIsFavorite(!isFavorite)}
          >
            <Heart
              width={22}
              height={22}
            />
          </TouchableOpacity>


          <TouchableOpacity
            style={styles.bagButton}
            activeOpacity={0.7}
          >
            <Catalog
              width={22}
              height={22}
            />

            {/* Cart Count */}
            <View style={styles.cartBadge}>
              <Text style={styles.cartCount}>
                2
              </Text>
            </View>

          </TouchableOpacity>

        </View>

      </View>


      {/* ================= CONTENT ================= */}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* PRODUCT IMAGE */}

        <View style={styles.imageContainer}>

          <Image
  source={product?.image}
  style={styles.productImage}
  resizeMode="cover"
/>


          {/* Bestseller */}
          <View style={styles.bestSellerBadge}>
            <Text style={styles.bestSellerText}>
              BESTSELLER
            </Text>
          </View>


          {/* Image Pagination Dot */}
          <View style={styles.pagination}>
            <View style={styles.activeDot} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>

        </View>


        {/* ================= PRODUCT INFO ================= */}

        <View style={styles.productInfo}>


          {/* Product ID + Price */}

          <View style={styles.productTopRow}>

            <View style={styles.productTitleArea}>

              <Text style={styles.productCode}>
                Bridal · AUR-BR-001
              </Text>

              <Text
                style={styles.productName}
                numberOfLines={2}
              >
                {product?.name || 'Noor Bridal Lehenga'}
              </Text>

            </View>


            <View style={styles.priceArea}>

              <Text style={styles.price}>
                {product?.price || '₹1,85,000'}
              </Text>

              <View style={styles.ratingRow}>

                <Text style={styles.reviewCount}>
                  85+ Sold
                </Text>

                <Text style={styles.star}>
                  ★
                </Text>

                <Text style={styles.rating}>
                  4.5
                </Text>

                <Text style={styles.reviewDot}>
                  •
                </Text>

                <Text style={styles.reviewNumber}>
                  9
                </Text>

              </View>

            </View>

          </View>


          {/* DESCRIPTION */}

          <Text style={styles.description}>
            A heirloom-worthy bridal lehenga featuring intricate
            zardozi craftsmanship across pure raw silk. Each motif
            is hand-embroidered by master artisans over 400+ hours.
          </Text>


          {/* ================= TYPE SELECT ================= */}

          <View style={styles.typeRow}>


            {/* READY TO WEAR */}

            <TouchableOpacity
              activeOpacity={0.85}
              style={[
                styles.typeCard,
                selectedType === 'ready' &&
                  styles.activeTypeCard,
              ]}
              onPress={() => setSelectedType('ready')}
            >

              <Text
                style={[
                  styles.typeTitle,
                  selectedType === 'ready' &&
                    styles.activeTypeTitle,
                ]}
              >
                READY-TO-WEAR
              </Text>

              <Text
                style={[
                  styles.typeDays,
                  selectedType === 'ready' &&
                    styles.activeTypeDays,
                ]}
              >
                5 -7 days
              </Text>

            </TouchableOpacity>


            {/* CUSTOM AI TAILORED */}

            <TouchableOpacity
              activeOpacity={0.85}
              style={[
                styles.typeCard,
                selectedType === 'custom' &&
                  styles.activeTypeCard,
              ]}
              onPress={() => setSelectedType('custom')}
            >

              <Text
                style={[
                  styles.typeTitle,
                  selectedType === 'custom' &&
                    styles.activeTypeTitle,
                ]}
              >
                CUSTOM AI TAILORED
              </Text>

              <Text
                style={[
                  styles.typeDays,
                  selectedType === 'custom' &&
                    styles.activeTypeDays,
                ]}
              >
                12 - 14 days
              </Text>

            </TouchableOpacity>

          </View>

        </View>

        <ColorSelector colors={productColors} defaultColor={productColors[2]}/>
        <SizeSelector defaultSize="S" />
        <CraftsmanshipDetails />
        <CustomerReviews />
        <PopularThisWeek products={popularProducts} onProductPress={(item) => navigation.push('ProductDetails', {product: item,})}/>


      </ScrollView>

        <ProductBottomAction onAddToBag = {()=>{navigation.navigate('OrderSummary')}} price={product?.price}/>

    </SafeAreaView>
  );
};


export default ProductDetailsScreen;



const styles = StyleSheet.create({

  /* ================= SCREEN ================= */

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },


  scrollContent: {
    paddingBottom: 30,
  },


  /* ================= HEADER ================= */

  header: {
    height: 72,

    paddingHorizontal: 20,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    backgroundColor: '#FFFFFF',
  },


  headerButton: {
    
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor:"#eef0f181",
    borderRadius:20,
    height:42,
    width:42,
  },


  logo: {
    position: 'absolute',
    left: 0,
    right: 0,

    textAlign: 'center',

    fontSize: 22,
    fontWeight: '700',

    color: '#161412',

    // fontFamily: 'CormorantGaramond-Bold',
  },


  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',

    gap: 6,
  },


  bagButton: {
    width: 40,
    height: 40,

    justifyContent: 'center',
    alignItems: 'center',

    position: 'relative',
  },


  cartBadge: {
    position: 'absolute',

    top: 3,
    right: 1,

    minWidth: 15,
    height: 15,

    borderRadius: 8,

    backgroundColor: '#004D35',

    justifyContent: 'center',
    alignItems: 'center',

    paddingHorizontal: 3,
  },


  cartCount: {
    fontSize: 8,
    fontWeight: '700',

    color: '#FFFFFF',
  },


  /* ================= PRODUCT IMAGE ================= */

  imageContainer: {
    width: '100%',
    height: 478,

    backgroundColor: '#EEE5D8',

    position: 'relative',
  },


  productImage: {
    width: '100%',
    height: '100%',
  },


  /* BEST SELLER */

  bestSellerBadge: {
    position: 'absolute',

    top: 20,
    left: 20,

    backgroundColor: '#004D35',

    paddingHorizontal: 13,
    paddingVertical: 7,

    borderRadius: 20,
  },


  bestSellerText: {
    fontSize: 9,
    fontWeight: '600',

    letterSpacing: 0.4,

    color: '#FFFFFF',
  },


  /* IMAGE DOTS */

  pagination: {
    position: 'absolute',

    bottom: 12,
    left: 0,
    right: 0,

    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',

    gap: 5,
  },


  activeDot: {
    width: 9,
    height: 9,

    borderRadius: 5,

    backgroundColor: '#D6A328',
  },


  dot: {
    width: 6,
    height: 6,

    borderRadius: 3,

    backgroundColor: 'rgba(255,255,255,0.75)',
  },


  /* ================= PRODUCT INFO ================= */

  productInfo: {
    paddingHorizontal: 20,
    paddingTop: 19,
  },


  productTopRow: {
    flexDirection: 'row',

    justifyContent: 'space-between',

    alignItems: 'flex-start',
  },


  productTitleArea: {
    flex: 1,

    paddingRight: 12,
  },


  productCode: {
    fontSize: 12,

    fontWeight: '500',

    color: '#C18726',

    marginBottom: 6,
  },


  productName: {
    fontSize: 21,
    lineHeight: 27,
    fontFamily:"serif",
    color: '#1C1916',

    // Screenshot ke close serif font
    // fontFamily: 'CormorantGaramond-Medium',
  },


  /* PRICE */

  priceArea: {
    alignItems: 'flex-end',
  },


  price: {
    fontSize: 20,

    fontWeight: '700',

    color: '#181714',
  },


  ratingRow: {
    marginTop: 4,

    flexDirection: 'row',
    alignItems: 'center',
  },


  reviewCount: {
    fontSize: 12,

    color: '#99948D',

    marginRight: 5,
  },


  star: {
    fontSize: 14,

    color: '#FFA439',

    marginRight: 3,
  },


  rating: {
    fontSize: 12,

    color: '#817C76',
  },


  reviewDot: {
    marginHorizontal: 4,

    fontSize: 18,

    color: '#B7B1AA',
  },


  reviewNumber: {
    fontSize: 12,

    color: '#817C76',
  },


  /* ================= DESCRIPTION ================= */

  description: {
    marginTop: 18,

    fontSize: 13,
    lineHeight: 21,

    color: '#827D77',
  },


  /* ================= TYPE OPTIONS ================= */

  typeRow: {
    flexDirection: 'row',

    gap: 12,

    marginTop: 21,
  },


  typeCard: {
    flex: 1,

    height: 57,

    borderWidth: 1,
    borderColor: '#E9C68C',

    borderRadius: 10,

    paddingHorizontal: 16,

    justifyContent: 'center',
  },


  activeTypeCard: {
    backgroundColor: '#004D35',

    borderColor: '#004D35',
  },


  typeTitle: {
    fontSize: 12,

    fontWeight: '600',

    color: '#494541',
  },


  activeTypeTitle: {
    color: '#FFFFFF',
    fontSize:12,
    fontWeight:"700",
  },


  typeDays: {
    marginTop: 5,

    fontSize: 12,

    color: '#8E8983',
  },


  activeTypeDays: {
    color: 'rgba(255,255,255,0.75)',
    
  },

});