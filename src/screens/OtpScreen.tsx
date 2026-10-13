import React, { useEffect, useRef, useState } from 'react';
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
  Keyboard,
  ScrollView,
  TouchableWithoutFeedback,
  useWindowDimensions,
  LayoutAnimation,
  UIManager,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

if (Platform.OS === 'android' && (UIManager as any).setLayoutAnimationEnabledExperimental) {
  (UIManager as any).setLayoutAnimationEnabledExperimental(true);
}

const OtpScreen = () => {
  const navigation = useNavigation<any>();
  const { height: screenHeight } = useWindowDimensions();

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(50);
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

  const inputs = useRef<any[]>([]);

  // Keyboard listener to dynamically collapse hero banner and keep OTP card visible above numpad
  useEffect(() => {
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const showSub = Keyboard.addListener(showEvent, () => {
      try {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      } catch (_) {}
      setIsKeyboardVisible(true);
    });

    const hideSub = Keyboard.addListener(hideEvent, () => {
      try {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      } catch (_) {}
      setIsKeyboardVisible(false);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const handleVerify = () => {
    Keyboard.dismiss();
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

  // OTP Input with paste support
  const handleChange = (text: string, index: number) => {
    const digitsOnly = text.replace(/[^0-9]/g, '');
    if (!digitsOnly) {
      const newOtp = [...otp];
      newOtp[index] = '';
      setOtp(newOtp);
      return;
    }

    // Support copy/paste of multi-digit OTP
    if (digitsOnly.length > 1) {
      const newOtp = [...otp];
      for (let i = 0; i < 6; i++) {
        if (index + i < 6 && digitsOnly[i]) {
          newOtp[index + i] = digitsOnly[i];
        }
      }
      setOtp(newOtp);
      const nextFocus = Math.min(index + digitsOnly.length, 5);
      inputs.current[nextFocus]?.focus();
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = digitsOnly.slice(-1);
    setOtp(newOtp);

    if (index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  // Backspace navigation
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
    }
  };

  // Dynamic hero height: 110dp when keyboard is open (luxury header banner), ~45% when closed
  const heroHeight = isKeyboardVisible ? 110 : Math.max(screenHeight * 0.45, 300);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="light-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <View style={styles.innerWrapper}>
            {/* ================= HERO ================= */}
            <View style={[styles.heroSection, { height: heroHeight }]}>
              <Image
                source={require('../assets/Images/OtpScreen.png')}
                style={styles.heroImage}
              />

              {/* Back Button */}
              <TouchableOpacity
                style={styles.backButton}
                onPress={() => navigation.goBack()}
                activeOpacity={0.7}
              >
                <Text style={styles.backArrow}>‹</Text>
              </TouchableOpacity>
            </View>

            {/* ================= OTP CARD ================= */}
            <View style={[styles.otpCard, isKeyboardVisible && styles.otpCardKeyboard]}>
              <Text style={styles.label}>VERIFICATION</Text>

              <Text style={styles.heading}>Enter OTP</Text>

              <Text style={styles.description}>
                We have sent a 6-digit verification code to +91-9876543210
              </Text>

              <Text style={styles.demoNote}>
                Demo Code: 123456 (or enter any 6 digits & tap Continue)
              </Text>

              {/* ================= OTP BOXES ================= */}
              <View style={styles.otpContainer}>
                {otp.map((digit, index) => {
                  const isFocusedOrFilled = digit !== '' || (index === 0 && otp.every(d => d === ''));
                  return (
                    <TextInput
                      key={index}
                      ref={(ref: any) => {
                        inputs.current[index] = ref;
                      }}
                      style={[
                        styles.otpInput,
                        isFocusedOrFilled && styles.activeOtpInput,
                      ]}
                      value={digit}
                      onChangeText={text => handleChange(text, index)}
                      onKeyPress={event => handleKeyPress(event, index)}
                      keyboardType="number-pad"
                      maxLength={6}
                      textAlign="center"
                      selectionColor="#D99A43"
                      autoFocus={index === 0}
                    />
                  );
                })}
              </View>

              {/* ================= RESEND ================= */}
              <View style={styles.resendContainer}>
                <TouchableOpacity
                  disabled={timer !== 0}
                  onPress={handleResend}
                  activeOpacity={0.7}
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
                <Text style={styles.continueText}>Continue</Text>
              </TouchableOpacity>

              {/* ================= SECURITY ================= */}
              <View style={styles.divider} />

              <View style={styles.securityContainer}>
                <Text style={styles.shield}>♡</Text>
                <Text style={styles.securityText}>
                  Your information is safe with us
                </Text>
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default OtpScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    flexGrow: 1,
    backgroundColor: '#FFFFFF',
  },
  innerWrapper: {
    flex: 1,
  },

  /* ================= HERO ================= */
  heroSection: {
    width: '100%',
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#1C1917',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 44 : 36,
    left: 18,
    width: 38,
    height: 38,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 20,
  },
  backArrow: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '300',
    marginTop: -4,
  },

  /* ================= OTP CARD ================= */
  otpCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -24,
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 24,
    zIndex: 10,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: -3 },
    elevation: 4,
  },
  otpCardKeyboard: {
    marginTop: -16,
    paddingTop: 16,
    paddingBottom: 20,
  },
  label: {
    fontSize: 10,
    letterSpacing: 1.2,
    color: '#777777',
    marginBottom: 2,
    fontWeight: '500',
  },
  heading: {
    fontSize: 26,
    color: '#171717',
    fontFamily: 'serif',
    lineHeight: 32,
    fontWeight: '600',
  },
  description: {
    marginTop: 4,
    fontSize: 12,
    lineHeight: 17,
    color: '#666666',
  },
  demoNote: {
    marginTop: 6,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600',
    color: '#0D583A',
  },

  /* ================= OTP BOXES ================= */
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
  },
  otpInput: {
    width: 44,
    height: 46,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 0,
    backgroundColor: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
    color: '#171717',
  },
  activeOtpInput: {
    borderColor: '#0D583A',
    borderWidth: 1.5,
    backgroundColor: '#FAF8F3',
  },

  /* ================= RESEND ================= */
  resendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
  },
  resendText: {
    fontSize: 11,
    color: '#777',
  },
  resendActive: {
    color: '#D99A43',
    fontWeight: '600',
  },
  timerText: {
    fontSize: 11,
    color: '#0D583A',
    fontWeight: '600',
  },

  /* ================= CONTINUE ================= */
  continueButton: {
    height: 46,
    marginTop: 18,
    borderRadius: 8,
    backgroundColor: '#0D583A',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#0D583A',
    shadowOpacity: 0.25,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  continueText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontFamily: 'serif',
    fontWeight: '600',
  },

  /* ================= BOTTOM ================= */
  divider: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginTop: 18,
  },
  securityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  shield: {
    color: '#0D583A',
    fontSize: 12,
    marginRight: 4,
  },
  securityText: {
    fontSize: 10,
    color: '#666666',
  },
});