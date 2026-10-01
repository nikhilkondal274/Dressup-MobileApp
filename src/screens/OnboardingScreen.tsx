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
import RArrow  from '../assets/Icons/RArrow.svg';


const OnboardingScreen = () => {

  const navigation = useNavigation();


  return (
    <SafeAreaView  style={styles.container}>


      <View>

        <Image
        source={require('../assets/Images/Boarding1.png')}
        style={styles.modelImage}
        
      />
      

      <View style={styles.header}>

        <Logo width={110} height={60}/>

        <TouchableOpacity>
          <Text style={styles.skip}>Skip</Text>
        </TouchableOpacity>
      </View>

      <View style={{paddingHorizontal: 24, zIndex: 2,}}>

      
      <Text style={styles.heading}>
        Discover{'\n'}Your Style
      </Text>

      
      <Text style={styles.description}>
        Explore timeless suits, lehengas{'\n'}
        and contemporary looks curated{'\n'}
        for every occasion.
      </Text>

     
      <View style={styles.categories}>
        <Text style={styles.suitcategory}>SUITS</Text>
        <Text style={styles.lehngacategory}>LEHENGAS</Text>
        <Text style={styles.plazocategory}>PLAZO SUITS</Text>
        <Text style={styles.indocategory}>INDO - WESTERN</Text>
        <Text style={styles.category}>KASHMIRI SUITS</Text>
        <Text style={styles.category}>& MORE</Text>
      </View>

      </View>
      </View>

      
      

     
      <View style={styles.pagination}>
        <View style={styles.activeDot} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>

      
      <TouchableOpacity onPress={() => navigation.navigate('OnboardingScreen2')} style={styles.nextButton}>
        <Text style={styles.nextText}>Next</Text>
        <RArrow width={15} height={15} style={styles.arrow}/>
      </TouchableOpacity>

    </SafeAreaView >
  );
};

export default OnboardingScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFDF9',
    paddingTop: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
  },


  skip: {
    fontSize: 16,
    color: '#222',
  },

  heading: {
    fontSize: 42,
    color: '#171717',
    fontFamily: 'serif',
    marginTop: 20,
  },

  description: {
    fontSize: 14,
    lineHeight: 22,
    color: '#444',
    marginTop: 16,
  },

  categories: {
    marginTop: 60,
    zIndex: 10,
    alignSelf: 'flex-start',
  },

  suitcategory:{
    borderTopColor: '#D99A43',
    color: '#222',
    borderTopWidth: 1,
    fontSize: 12,
    paddingVertical: 5,
    width:'35',
  },
  lehngacategory:{
    borderTopColor: '#D99A43',
    color: '#222',
    borderTopWidth: 1,
    fontSize: 12,
    paddingVertical: 5,
    width:'56',
  },

  plazocategory:{
    borderTopColor: '#D99A43',
    color: '#222',
    borderTopWidth: 1,
    fontSize: 12,
    paddingVertical: 5,
    width:'68',
  },

  indocategory:{
    borderTopColor: '#D99A43',
    color: '#222',
    borderTopWidth: 1,
    fontSize: 12,
    paddingVertical: 5,
    width:'85',
  },
  

  category: {
    fontSize: 12,
    letterSpacing: 1,
    color: '#222',
    paddingVertical: 5,
    zIndex: 10,
    
  },

  modelImage: {
    position: 'absolute',
    width: '100%',
    height: 590,
    
  },

  pagination: {
    position: 'absolute',
    bottom: 100,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 5,
  },

  activeDot: {
    width: 22,
    height: 10,
    borderRadius: 10,
    backgroundColor: '#0D583A',
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 10,
    backgroundColor: '#D9D9D9',
  },

  nextButton: {
    position: 'absolute',
    bottom: 30,
    left: 18,
    right: 18,
    height: 55,
    borderRadius: 10,
    backgroundColor: '#0D583A',

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  nextText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontFamily: 'serif',
  },

  arrow: {
    position: 'absolute',
    right: 25,
    color: '#FFFFFF',
    fontSize: 24,
  },

});