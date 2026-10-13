import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from 'react-native';
import Logo from '../assets/Images/Logo.svg';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import MeasurementCard from '../components/MeasurementCard';
import RArrow from '../assets/Icons/RArrow.svg';
import BackArrow from '../assets/Icons/BackArrow.svg';

const { width } = Dimensions.get('window');



const OnboardingScreen = () => {
  const navigation = useNavigation<any>();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const slides = [
    {
      id: '1',
      image: require('../assets/Images/Boarding1.png'),
      imageStyle: { aspectRatio: 402 / 630 },
      heading: 'Discover\nYour Style',
      description: 'Explore timeless suits, lehengas\nand contemporary looks curated\nfor every occasion.',
      component: (
        <View style={styles.categories}>
          <View style={[styles.separator, { width: 40 }]} />
          <Text style={styles.category}>SUITS</Text>
          <Text style={styles.category}>LEHENGAS</Text>
          
          <View style={[styles.separator, { width: 80 }]} />
          <Text style={styles.category}>PLAZO SUITS</Text>
          
          <View style={[styles.separator, { width: 100 }]} />
          <Text style={styles.category}>INDO - WESTERN</Text>
          <Text style={styles.category}>KASHMIRI SUITS</Text>
          <Text style={styles.category}>& MORE</Text>
        </View>
      ),
    },
    {
      id: '2',
      image: require('../assets/Images/Boarding2.png'),
      imageStyle: { aspectRatio: 402 / 630 },
      heading: 'Your Perfect Fit,\nSimplified',
      description: 'Smart measurement help\nyou discover outfits\ndesigned to fit and feel\nbetter',
      component: (
        <View style={[styles.categories, { marginTop: 24 }]}>
          <MeasurementCard />
        </View>
      ),
    },
    {
      id: '3',
      image: require('../assets/Images/Boarding3.png'),
      imageStyle: { aspectRatio: 402 / 630 },
      heading: 'Your Wardrobe,\nReimagined',
      description: 'Explore timeless suits, lehengas\nand contemporary looks curated\nfor every occasion.',
      component: (
        <View style={styles.categories}>
          <View style={[styles.separator, { width: 40 }]} />
          <Text style={styles.category}>TRADITIONAL</Text>
          <Text style={styles.category}>MODERN</Text>
          
          <View style={[styles.separator, { width: 80 }]} />
          <Text style={styles.category}>LUXURY</Text>
          
          <View style={[styles.separator, { width: 100 }]} />
          <Text style={styles.category}>EVERYDAY</Text>
          <Text style={styles.category}>FOR EVERY YOU</Text>
        </View>
      ),
    },
  ];

  const goNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1, animated: true });
    } else {
      navigation.navigate('WelcomeScreen');
    }
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      flatListRef.current?.scrollToIndex({ index: currentIndex - 1, animated: true });
    }
  };

  const onMomentumScrollEnd = (e: any) => {
    const contentOffsetX = e.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffsetX / width);
    setCurrentIndex(index);
  };

  const renderItem = ({ item }: { item: any }) => (
    <View style={{ width, flex: 1 }}>
      <Image source={item.image} style={[styles.modelImage, item.imageStyle]} />
      
      <View style={styles.slideContent}>
        <Text style={styles.heading}>{item.heading}</Text>
        <Text style={styles.description}>{item.description}</Text>
        {item.component}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.absoluteHeader}>
        <View style={styles.headerLeft}>
          {currentIndex > 0 && (
            <TouchableOpacity
              onPress={goPrev}
              style={styles.headerBackButton}
              activeOpacity={0.7}
            >
              <BackArrow width={22} height={22} />
            </TouchableOpacity>
          )}
          <Logo width={110} height={60} />
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('WelcomeScreen')}>
          <Text style={styles.skip}>Skip</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        ref={flatListRef}
        data={slides}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        bounces={false}
        onMomentumScrollEnd={onMomentumScrollEnd}
        scrollEventThrottle={16}
      />

      <View style={styles.pagination}>
        {slides.map((_, index) => (
          <View
            key={index}
            style={currentIndex === index ? styles.activeDot : styles.dot}
          />
        ))}
      </View>

      <View style={styles.bottomControls}>
        {currentIndex > 0 && (
          <TouchableOpacity
            onPress={goPrev}
            style={styles.prevButton}
            activeOpacity={0.8}
          >
            <Text style={styles.prevText}>Back</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity onPress={goNext} style={styles.nextButtonDynamic} activeOpacity={0.8}>
          <Text style={styles.nextText}>
            {currentIndex === slides.length - 1 ? 'Start Exploring' : 'Next'}
          </Text>
          <RArrow width={18} height={18} style={styles.arrow} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default OnboardingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FBF8F1',
    paddingTop: 20,
  },
  absoluteHeader: {
    position: 'absolute',
    top: 55,
    left: 24,
    right: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 10,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerBackButton: {
    width: 38,
    height: 38,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.75)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  skip: {
    fontSize: 17,
    color: '#171717',
    fontFamily: 'CormorantGaramond-Medium',
  },
  slideContent: {
    paddingHorizontal: 24,
    zIndex: 2,
    marginTop: 130,
  },
  heading: {
    fontSize: 48,
    color: '#171717',
    fontFamily: 'CormorantGaramond-Medium',
    marginTop: 0,
    lineHeight: 52,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    color: '#444444',
    marginTop: 10,
    fontFamily: 'Manrope-Medium',
  },
  categories: {
    marginTop: 35,
    zIndex: 10,
    alignSelf: 'flex-start',
  },
  separator: {
    height: 1,
    backgroundColor: '#D99A43',
    marginVertical: 10,
  },
  category: {
    fontSize: 14,
    letterSpacing: 1.5,
    color: '#171717',
    paddingVertical: 6,
    zIndex: 10,
    fontFamily: 'Manrope-SemiBold',
  },
  modelImage: {
    position: 'absolute',
    top: 0,
    width: '100%',
  },
  pagination: {
    position: 'absolute',
    bottom: 106,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  activeDot: {
    width: 20,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#114D32',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D1D5DB',
  },
  bottomControls: {
    position: 'absolute',
    bottom: 30,
    left: 24,
    right: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  prevButton: {
    height: 56,
    paddingHorizontal: 22,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E6D4BE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  prevText: {
    color: '#114D32',
    fontSize: 16,
    fontFamily: 'Manrope-SemiBold',
    fontWeight: '600',
  },
  nextButtonDynamic: {
    flex: 1,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#114D32',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontFamily: 'CormorantGaramond-Medium',
  },
  arrow: {
    position: 'absolute',
    right: 24,
    color: '#FFFFFF',
  },
});