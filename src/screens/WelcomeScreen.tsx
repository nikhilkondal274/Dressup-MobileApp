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
    backgroundColor: '#2c2924',
  },


  /* ---------------- HERO ---------------- */

  heroSection: {
    height: '54%',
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
    top: 35,
    left: 28,
  },

  skipButton: {
    position: 'absolute',
    top: 35,
    right: 28,
    padding: 5,
  },

  skipText: {
    fontSize: 16,
    color: '#faf1f1',
    fontFamily: 'serif',
  },

  heroTitle: {
    position: 'absolute',
    left: 30,
    top: 135,

    fontSize: 38,
    lineHeight: 45,

    color: '#171717',
    fontFamily: 'serif',
  },


  /* ---------------- BOTTOM CARD ---------------- */

  bottomCard: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,

    minHeight: '51%',

    backgroundColor: '#FFFFFF',

    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,

    paddingHorizontal: 22,
    paddingTop: 28,
    paddingBottom: 20,
  },

  title: {
    fontSize: 26,
    color: '#171717',

    fontFamily: 'serif',

    textAlign: 'center',
  },

  subtitle: {
    marginTop: 6,
    marginBottom: 26,

    textAlign: 'center',

    fontSize: 13,
    color: '#777',
  },


  /* ---------------- BUTTON ---------------- */

  loginButton: {
    width: '100%',
    height: 52,

    borderRadius: 27,

    borderWidth: 1,
    borderColor: '#DDDDDD',

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    paddingHorizontal: 18,

    marginBottom: 12,

    backgroundColor: '#FFFFFF',
  },

  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  socialIcon: {
    width: 20,
    height: 20,
    resizeMode: 'contain',

    marginRight: 14,
  },

  phoneIcon: {
    width: 20,
    fontSize: 18,
    color: '#000',

    marginRight: 14,
  },

  buttonText: {
    fontSize: 14,
    fontWeight: '500',

    color: '#555',
  },


  /* ---------------- OR ---------------- */

  orContainer: {
    flexDirection: 'row',
    alignItems: 'center',

    marginTop: 8,
    marginHorizontal: 25,
  },

  line: {
    flex: 1,
    height: 1,

    backgroundColor: '#DDDDDD',
  },

  orText: {
    marginHorizontal: 12,

    fontSize: 12,
    color: '#222',

    fontFamily: 'serif',
  },


  /* ---------------- LOGIN ---------------- */

  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',

    marginTop: 20,
  },

  accountText: {
    fontSize: 12,
    color: '#555',
  },

  loginText: {
    fontSize: 12,

    color: '#D9912B',
    fontWeight: '600',

    marginLeft: 4,
  },

});