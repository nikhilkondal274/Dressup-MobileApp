import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import Logo from '../assets/Images/Logo.svg';
import BackArroe from '../assets/Icons/BackArroe.svg';
import { useNavigation } from '@react-navigation/native';

const AddNumber = () => {

const navigation = useNavigation();




  return (


    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>




      {/* Transparent Status Bar */}
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />

      {/* ================= HERO IMAGE ================= */}

      <View style={styles.heroSection}>

        <Image
          source={require('../assets/Images/AddNum.png')}
          style={styles.heroImage}
        />

        {/* Back Button */}
        <TouchableOpacity style={styles.backButton}>
          <BackArroe width={42} height={42} />
        </TouchableOpacity>

        {/* Logo */}
        <View style={styles.logo}>
          <Logo width={105} height={55} />
        </View>

      </View>


      {/* ================= LOGIN CARD ================= */}

      <View style={styles.loginCard}>

        <Text style={styles.heading}>
          Login
        </Text>

        <Text style={styles.description}>
          Please confirm your country code and enter your phone number.
        </Text>


        {/* ================= PHONE INPUT ================= */}

        <View style={styles.phoneBox}>

          {/* Country */}
          <TouchableOpacity style={styles.countryRow}>

            <View style={styles.countryLeft}>
              <Text style={styles.flag}>🇮🇳</Text>

              <Text style={styles.countryText}>
                India
              </Text>

              <Text style={styles.downArrow}>⌄</Text>
            </View>

          </TouchableOpacity>


          {/* Number */}
          <View style={styles.numberRow}>

            <Text style={styles.countryCode}>
              +91
            </Text>

            <View style={styles.verticalLine} />

            <TextInput
              style={styles.input}
              placeholder="000 00 00 000"
              placeholderTextColor="#999"
              keyboardType="phone-pad"
              maxLength={10}
            />

          </View>

        </View>


        {/* ================= CONTINUE ================= */}

        <TouchableOpacity onPress={() => navigation.navigate('OtpScreen')} style={styles.continueButton} activeOpacity={0.8}>
          <Text style={styles.continueText}>
            Continue
          </Text>
        </TouchableOpacity>

      </View>

    </KeyboardAvoidingView>
  );
};

export default AddNumber;


const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },


  /* ================= HERO ================= */

  heroSection: {
    width: '100%',
    height: '62%',
    position: 'relative',
    overflow: 'hidden',
  },

  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },


  /* Back Button */

  backButton: {
    position: 'absolute',

    top: 40,
    left: 22,

    borderRadius: 12,   

    alignItems: 'center',
    justifyContent: 'center',

    elevation: 4,

    shadowColor: '#000',
    shadowOpacity: 0.10,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },


  /* Logo */

  logo: {
    position: 'absolute',

    top: 65,
    right: 25,
  },


  /* ================= LOGIN CARD ================= */

  loginCard: {
    position: 'absolute',

    left: 0,
    right: 0,
    bottom: 0,

    height: '43%',

    backgroundColor: '#FFFFFF',

    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,

    paddingHorizontal: 22,
    paddingTop: 27,
  },


  /* Heading */

  heading: {
    fontSize: 25,

    color: '#171717',

    fontFamily: 'serif',
    fontWeight: '500',
  },


  /* Description */

  description: {
    marginTop: 5,

    fontSize: 13,
    lineHeight: 18,

    color: '#6D6D6D',
  },


  /* ================= PHONE BOX ================= */

  phoneBox: {
    marginTop: 20,

    width: '100%',

    borderWidth: 1,
    borderColor: '#E8C98E',

    borderRadius: 8,

    overflow: 'hidden',

    backgroundColor: '#FFFFFF',
  },


  /* Country */

  countryRow: {
    height: 40,

    justifyContent: 'center',

    paddingHorizontal: 20,

    borderBottomWidth: 1,
    borderBottomColor: '#E8C98E',
  },

  countryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  flag: {
    fontSize: 18,
    marginRight: 9,
  },

  countryText: {
    fontSize: 14,
    color: '#242424',
  },

  downArrow: {
    marginLeft: 8,

    fontSize: 17,
    color: '#111',

    marginTop: -4,
  },


  /* ================= NUMBER ================= */

  numberRow: {
    height: 40,

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 20,
  },

  countryCode: {
    width: 38,

    fontSize: 14,
    color: '#333',
  },

  verticalLine: {
    width: 1,
    height: 22,

    backgroundColor: '#D8D8D8',

    marginRight: 15,
  },

  input: {
    flex: 1,

    height: '100%',

    paddingVertical: 0,

    fontSize: 14,
    color: '#222',
  },


  /* ================= BUTTON ================= */

  continueButton: {
    width: '100%',
    height: 49,

    marginTop: 27,

    borderRadius: 10,

    backgroundColor: '#0D583A',

    alignItems: 'center',
    justifyContent: 'center',
  },

  continueText: {
    fontSize: 16,

    color: '#FFFFFF',

    fontFamily: 'serif',
  },

});