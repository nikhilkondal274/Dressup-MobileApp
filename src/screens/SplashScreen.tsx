import {  View } from 'react-native'
import Logo from '../assets/Images/Logo.svg';
import { useEffect } from 'react';



const SplashScreen = ({navigation}) => {

  useEffect(()=>{
    setTimeout(()=>{
      navigation.replace('OnboardingScreen');

    }, 2000);
  })


  return (
    <View style={styles.container}>

      {/* Top Left Shape */}
      <View style={styles.topShape} />

      {/* Center Logo */}
      <Logo width={120} height={60} />

      {/* Bottom Right Shape */}
      <View style={styles.bottomShape} />

    </View>
  )
}

export default SplashScreen;


const styles = {

  container: {
    flex: 1,
    backgroundColor: '#FFF9F0',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },

  logo: {
    width: 150,
    height: 80,
    zIndex: 2,
  },

  topShape: {
    position: 'absolute',
    width: 180,
    height: 230,
    backgroundColor: '#FAEED5',
    borderRadius: 100,
    top: -40,
    left: -90,
    transform: [{rotate: '-20deg'}],
  },

  bottomShape: {
    position: 'absolute',
    width: 200,
    height: 250,
    backgroundColor: '#FAEED5',
    borderRadius: 120,
    bottom: -60,
    right: -110,
    transform: [{rotate: '20deg'}],
  },
  
}