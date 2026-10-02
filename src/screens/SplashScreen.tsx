import { StyleSheet, View } from 'react-native';
import Logo from '../assets/Images/Logo.svg';
import { useEffect } from 'react';
import { COLORS } from '../constants/theme';

const SplashScreen = ({ navigation }: any) => {

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('OnboardingScreen');
    }, 2000);
    return () => clearTimeout(timer); // Added cleanup for best practice
  }, [navigation]);

  return (
    <View style={styles.container}>

      {/* Top Left Shape */}
      <View style={styles.topShape} />

      {/* Center Logo */}
      <Logo width={180} height={90} />

      {/* Bottom Right Shape */}
      <View style={styles.bottomShape} />

    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FBF8F1', // Matched Figma background
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  topShape: {
    position: 'absolute',
    top: -100,
    left: -80,
    width: 280,
    height: 350,
    backgroundColor: '#F0E5D1', // Matched Figma blob color
    borderBottomRightRadius: 200,
    borderBottomLeftRadius: 100,
    borderTopRightRadius: 100,
  },
  bottomShape: {
    position: 'absolute',
    bottom: -100,
    right: -120,
    width: 350,
    height: 400,
    backgroundColor: '#F0E5D1',
    borderTopLeftRadius: 250,
    borderTopRightRadius: 100,
    borderBottomLeftRadius: 100,
  },
});