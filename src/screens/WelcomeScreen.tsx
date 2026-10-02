import {
  View,
  Text,
  StyleSheet,
  Image,
  StatusBar,
  TouchableOpacity,
} from 'react-native';

import Logo from '../assets/Images/Logo.svg';
import ContiGoogle from '../assets/Icons/ContiGoogle.svg';
import ContinueApple from '../assets/Icons/ContinueApple.svg';
import ContinuePhone from '../assets/Icons/ContinuePhone.svg';
import { useNavigation } from '@react-navigation/native';
import Arrow11 from '../assets/Icons/Arrow11.svg';










const WelcomeScreen = () => {

  const navigation = useNavigation();




  return (
    <View style={styles.container}>

        <StatusBar
    translucent
    backgroundColor="transparent"
    barStyle="dark-content"
  />

      {/* HERO */}
      <View style={styles.heroSection}>

        <Image
          source={require('../assets/Images/WelcomeModel.png')}
          style={styles.heroImage}
        />

        
        <View style={styles.logo}>
          <Logo width={115} height={65} />
        </View>

        
        <TouchableOpacity onPress={()=>{navigation.navigate('MainTabs')}} style={styles.skipButton}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>

       
        <Text style={styles.heroTitle}>
          Elegance{'\n'}
          In Every{'\n'}
          Thread
        </Text>

      </View>


      {/* BOTTOM CARD */}
      <View style={styles.bottomCard}>

        <Text style={styles.title}>
          Continue to Explore
        </Text>

        <Text style={styles.subtitle}>
          Find Your perfect outfit for every occasion
        </Text>


        {/* PHONE */}
        <TouchableOpacity onPress={() => navigation.navigate('AddNumber')} style={styles.loginButton}>

          <View style={styles.leftContent}>
            <ContinuePhone  style={styles.socialIcon} /> 

            <Text style={styles.buttonText}>
              Continue with Phone
            </Text>
          </View>

          
          
          <Arrow11 width={12} height={12} />

          
          

        </TouchableOpacity>


        {/* GOOGLE */}
        <TouchableOpacity style={styles.loginButton}>

          <View style={styles.leftContent}>

            <ContiGoogle  style={styles.socialIcon} />

            <Text style={styles.buttonText}>
              Continue with Google
            </Text>

          </View>

          <Arrow11 width={12} height={12} />

        </TouchableOpacity>


        {/* APPLE */}
        <TouchableOpacity style={styles.loginButton}>

          <View style={styles.leftContent}>

            <ContinueApple  style={styles.socialIcon} />

            <Text style={styles.buttonText}>
              Continue with Apple
            </Text>

          </View>

          <Arrow11 width={12} height={12} />

        </TouchableOpacity>


        {/* OR */}
        <View style={styles.orContainer}>

          <View style={styles.line} />

          <Text style={styles.orText}>OR</Text>

          <View style={styles.line} />

        </View>


        {/* LOGIN */}
        <View style={styles.loginContainer}>

          <Text style={styles.accountText}>
            Already have an account?
          </Text>

          <TouchableOpacity>
            <Text style={styles.loginText}>
              Login
            </Text>
          </TouchableOpacity>

        </View>

      </View>

    </View>
  );
};

export default WelcomeScreen;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FBF8F1', // Adjusted to match the light theme
  },

  /* ---------------- HERO ---------------- */
  heroSection: {
    height: '56%',
    position: 'relative',
    overflow: 'hidden',
  },

  heroImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  logo: {
    position: 'absolute',
    top: 50,
    left: 28,
  },

  skipButton: {
    position: 'absolute',
    top: 50,
    right: 28,
    padding: 5,
  },

  skipText: {
    fontSize: 18,
    color: '#171717',
    fontFamily: 'CormorantGaramond-Medium',
  },

  heroTitle: {
    position: 'absolute',
    left: 28,
    top: 170,
    fontSize: 48,
    lineHeight: 54,
    color: '#171717',
    fontFamily: 'CormorantGaramond-Medium',
  },

  /* ---------------- BOTTOM CARD ---------------- */
  bottomCard: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,

    minHeight: '48%',

    backgroundColor: '#FFFFFF',

    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,

    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 24,
  },

  title: {
    fontSize: 32,
    color: '#171717',
    fontFamily: 'CormorantGaramond-Medium',
    textAlign: 'center',
  },

  subtitle: {
    marginTop: 8,
    marginBottom: 32,
    textAlign: 'center',
    fontSize: 14,
    color: '#555555',
    fontFamily: 'Manrope-Regular',
  },

  /* ---------------- BUTTON ---------------- */
  loginButton: {
    width: '100%',
    height: 56,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
  },

  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  socialIcon: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
    marginRight: 16,
  },

  phoneIcon: {
    width: 20,
    fontSize: 18,
    color: '#000',
    marginRight: 14,
  },

  buttonText: {
    fontSize: 15,
    fontFamily: 'Manrope-SemiBold',
    color: '#0D583A',
  },

  /* ---------------- OR ---------------- */
  orContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 12,
    marginHorizontal: 30,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },

  orText: {
    marginHorizontal: 14,
    fontSize: 14,
    color: '#171717',
    fontFamily: 'CormorantGaramond-SemiBold',
  },

  /* ---------------- LOGIN ---------------- */
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },

  accountText: {
    fontSize: 14,
    color: '#555555',
    fontFamily: 'Manrope-Regular',
  },

  loginText: {
    fontSize: 14,
    color: '#D99A43',
    fontFamily: 'Manrope-SemiBold',
    marginLeft: 6,
  },
});