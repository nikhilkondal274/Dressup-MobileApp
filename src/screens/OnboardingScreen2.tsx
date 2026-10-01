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
import MeasurementCard from '../components/MeasurementCard';
import RArrow from '../assets/Icons/RArrow.svg';
 

const OnboardingScreen2 = () => {

  const navigation = useNavigation();


  return (
    <SafeAreaView  style={styles.container}>


      <View>

        <Image
        source={require('../assets/Images/secondModel.png')}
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
        Your Perfect Fit, Simplified
      </Text>

      
      <Text style={styles.description}>
        Smart measurement help{'\n'} 
        you discover outfits {'\n'}
        designed to fit and feel {'\n'}
        better
      </Text>

     
      <View style={styles.categories}>
        <MeasurementCard />
      </View>

      </View>
      </View>

      
      

     
      <View style={styles.pagination}>
        <View style={styles.dot} />
        <View style={styles.activeDot} />
        <View style={styles.dot} />
      </View>

      
      <TouchableOpacity onPress={() => navigation.navigate('OnboardingScreen3')} style={styles.nextButton}>
        <Text style={styles.nextText}>Next</Text>
        <RArrow width={15} height={15} style={styles.arrow}/>
      </TouchableOpacity>

    </SafeAreaView >
  );
};

export default OnboardingScreen2;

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
    marginTop: 12,
  },

  description: {
    top:'20',
    fontSize: 15,
  lineHeight: 22,
  fontWeight: '300',
  color: '#292929',
  letterSpacing: 0,
  },
  

  categories: {
    marginTop: 40,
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
  },

});