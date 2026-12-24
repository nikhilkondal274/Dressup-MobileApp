import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Logo from '../assets/Images/Logo.svg';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import RArrow from '../assets/Icons/RArrow.svg';
// import BackArrow from '../assets/Icons/BackArrow.svg';

const OnboardingScreen3 = () => {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Image
          source={require('../assets/Images/ThirdScreen.png')}
          style={styles.modelImage}
        />
        
        <View style={styles.header}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>

            {/* <TouchableOpacity onPress={() => navigation.goBack()} activeOpacity={0.7} style={{ padding: 4 }}>
              <BackArrow width={22} height={22} />
            </TouchableOpacity> */}

            <Logo width={110} height={60}/>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('WelcomeScreen')}>
            <Text style={styles.skip}>Skip</Text>
          </TouchableOpacity>
        </View>

        <View style={{paddingHorizontal: 2, zIndex: 2}}>
          <Text style={styles.heading}>
            Your Wardrobe,{'\n'}Reimagined
          </Text>
          
          <Text style={styles.description}>
            Explore timeless suits, lehengas{'\n'}
            and contemporary looks curated{'\n'}
            for every occasion.
          </Text>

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
        </View>
      </View>

      <View style={styles.pagination}>
        <View style={styles.dot} />
        <View style={styles.dot} />
        <View style={styles.activeDot} />
      </View>

      <TouchableOpacity onPress={() => navigation.navigate('WelcomeScreen')} style={styles.nextButton}>
        <Text style={styles.nextText}>Start Exploring</Text>
        <RArrow width={15} height={15} style={styles.arrow}/>
      </TouchableOpacity>
    </SafeAreaView >
  );
};

export default OnboardingScreen3;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FBF8F1',
    paddingTop: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    alignItems: 'center',
    marginTop: 10,
  },
  skip: {
    fontSize: 16,
    color: '#222',
  },
  heading: {
    fontSize: 42,
    color: '#171717',
    fontFamily: 'serif',
    marginTop: 30,
  },
  description: {
    fontSize: 10,
    lineHeight: 4,
    color: '#444',
    backgroundColor:"#fff",
  },

  categories: {
    marginTop: 60,
    alignSelf: 'flex-start',
  },
  separator: {
    height: 1,
    backgroundColor: '#D99A43',
    marginVertical: 8,
  },
  category: {
    fontSize: 13,
    letterSpacing: 1.2,
    color: '#222',
    paddingVertical: 4,
    zIndex: 10,
    fontWeight: '500',
  },
  modelImage: {
    position: 'absolute',
    width: '100%',
    height: 600,
  },
  pagination: {
    position: 'absolute',
    bottom: 110,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  activeDot: {
    width: 24,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#0D583A',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D1D5DB',
  },
  nextButton: {
    position: 'absolute',
    bottom: 30,
    left: 24,
    right: 24,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#0D583A',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'serif',
  },
  arrow: {
    position: 'absolute',
    right: 24,
    color: '#FFFFFF',
  },
});