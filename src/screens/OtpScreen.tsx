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

import { useEffect, useRef, useState } from 'react';
import { useNavigation } from '@react-navigation/native';

const OtpScreen = () => {
  const navigation = useNavigation<any>();

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(50);

  const inputs = useRef<any[]>([]);

  const handleVerify = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'MainTabs' }],
    });
  };

  // Resend Timer
  useEffect(() => {
    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer(prev => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);


  // OTP Input
  const handleChange = (text: string, index: number) => {
    const value = text.replace(/[^0-9]/g, '');

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);

    setOtp(newOtp);

    if (value && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };


  // Backspace
  const handleKeyPress = (event: any, index: number) => {
    if (
      event.nativeEvent.key === 'Backspace' &&
      otp[index] === '' &&
      index > 0
    ) {
      inputs.current[index - 1]?.focus();
    }
  };


  // Resend OTP
  const handleResend = () => {
    if (timer === 0) {
      setOtp(['', '', '', '', '', '']);
      setTimer(50);

      inputs.current[0]?.focus();

      // Call resend OTP API here
    }
  };


  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >

      <StatusBar
        barStyle="light-content"
      />


      {/* ================= HERO ================= */}

      <View style={styles.heroSection}>

        <Image
          source={require('../assets/Images/OtpScreen.png')}
          style={styles.heroImage}
        />


        {/* Back Button */}

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>

          <Text style={styles.backArrow}>‹</Text>

        </TouchableOpacity>

      </View>


      {/* ================= OTP CARD ================= */}

      <View style={styles.otpCard}>

        <Text style={styles.label}>
          VERIFICATION
        </Text>

        <Text style={styles.heading}>
          Enter OTP
        </Text>

        <Text style={styles.description}>
          We have sent a 6-digit verification code to +91-9876543210
        </Text>

        <Text style={styles.demoNote}>
          Demo Code: 123456 (or enter any 6 digits & tap Continue)
        </Text>


        {/* ================= OTP BOXES ================= */}

        <View style={styles.otpContainer}>

          {otp.map((digit, index) => (

            <TextInput
              key={index}

              ref={(ref: any) => {
                inputs.current[index] = ref;
              }}

              style={[
                styles.otpInput,

                digit !== '' && styles.activeOtpInput,

                index === 0 &&
                  otp.every(item => item === '') &&
                  styles.activeOtpInput,
              ]}

              value={digit}

              onChangeText={text =>
                handleChange(text, index)
              }

              onKeyPress={event =>
                handleKeyPress(event, index)
              }

              keyboardType="number-pad"

              maxLength={1}

              textAlign="center"

              selectionColor="#D99A43"

              autoFocus={index === 0}
            />

          ))}

        </View>


        {/* ================= RESEND ================= */}

        <View style={styles.resendContainer}>

          <TouchableOpacity
            disabled={timer !== 0}
            onPress={handleResend}
          >

            <Text
              style={[
                styles.resendText,
                timer === 0 && styles.resendActive,
              ]}
            >
              Resend OTP
            </Text>

          </TouchableOpacity>

          {timer > 0 && (
            <Text style={styles.timerText}>
              {' '}in 00:{timer.toString().padStart(2, '0')}
            </Text>
          )}

        </View>


        {/* ================= CONTINUE ================= */}

        <TouchableOpacity
          style={styles.continueButton}
          activeOpacity={0.8}
          onPress={handleVerify}
        >

          <Text style={styles.continueText}>
            Continue
          </Text>

        </TouchableOpacity>


        {/* ================= SECURITY ================= */}

        <View style={styles.divider} />


        <View style={styles.securityContainer}>

          <Text style={styles.shield}>
            ♡
          </Text>

          <Text style={styles.securityText}>
            Your information is safe with us
          </Text>

        </View>

      </View>

    </KeyboardAvoidingView>
  );
};

export default OtpScreen;


const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },


  /* ================= HERO ================= */

  heroSection: {
    flex: 1,
    width: '100%',
  },

  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },


  /* Back */

  backButton: {
    position: 'absolute',

    top: 40,
    left: 18,

    width: 38,
    height: 38,

    borderRadius: 8,

    backgroundColor: 'rgba(255,255,255,0.25)',

    alignItems: 'center',
    justifyContent: 'center',
  },

  backArrow: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '300',

    marginTop: -4,
  },


  /* ================= CARD ================= */

  otpCard: {
    backgroundColor: '#FFFFFF',

    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,

    marginTop: -25,

    paddingHorizontal: 16,
    paddingTop: 23,
    paddingBottom: 25,

    zIndex: 10,
  },


  label: {
    fontSize: 10,
    color: '#777',

    marginBottom: 2,
  },


  heading: {
    fontSize: 25,

    color: '#171717',

    fontFamily: 'serif',

    lineHeight: 30,
  },


  description: {
    marginTop: 5,

    fontSize: 12,
    lineHeight: 16,

    color: '#666',
  },

  demoNote: {
    marginTop: 6,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600',
    color: '#0D583A',
  },


  /* ================= OTP ================= */

  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',

    marginTop: 18,
  },


  otpInput: {
    width: 37,
    height: 38,

    borderWidth: 1,
    borderColor: '#DDDDDD',

    borderRadius: 7,

    padding: 0,

    backgroundColor: '#FFFFFF',

    fontSize: 18,

    color: '#222',
  },


  activeOtpInput: {
    borderColor: '#D99A43',
  },


  /* ================= RESEND ================= */

  resendContainer: {
    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'center',

    marginTop: 15,
  },


  resendText: {
    fontSize: 10,
    color: '#777',
  },


  resendActive: {
    color: '#D99A43',
    fontWeight: '500',
  },


  timerText: {
    fontSize: 10,

    color: '#07583B',

    fontWeight: '600',
  },


  /* ================= CONTINUE ================= */

  continueButton: {
    height: 42,

    marginTop: 24,

    borderRadius: 8,

    backgroundColor: '#0D583A',

    alignItems: 'center',
    justifyContent: 'center',
  },


  continueText: {
    color: '#FFFFFF',

    fontSize: 15,

    fontFamily: 'serif',
  },


  /* ================= BOTTOM ================= */

  divider: {
    height: 1,

    backgroundColor: '#EEEEEE',

    marginTop: 22,
  },


  securityContainer: {
    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'center',

    marginTop: 16,
  },


  shield: {
    color: '#07583B',

    fontSize: 13,

    marginRight: 4,
  },


  securityText: {
    fontSize: 9,

    color: '#444',
  },

});