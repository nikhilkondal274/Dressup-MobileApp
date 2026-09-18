import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { BlurView } from '@react-native-community/blur';
import Logo from '../assets/Images/Logo.svg';



const MeasurementCard = () => {
  return (
    <View style={styles.cardWrapper}>

      <BlurView
        style={StyleSheet.absoluteFill}
        blurType="light"
        blurAmount={2}
        reducedTransparencyFallbackColor="rgba(255,255,255,0.75)"
      />

      {/* Transparent Glass Overlay */}
      <View style={styles.glassOverlay} />

      {/* Scan Icon */}
      <View style={styles.scanIcon}>
        <Text style={styles.scanSymbol}>⌗</Text>
      </View>

      {/* AI Measurement */}
      <Text style={styles.aiTitle}>
        AI MEASUREMENT
      </Text>

      <Text style={styles.degree}>
        360°
      </Text>

      {/* Body Measurement Placeholder */}
      <View style={styles.bodyArea}>
  <Logo width={70} height={100} />
</View>

      {/* Benefits */}
      <View style={styles.benefits}>

        <View style={styles.benefitItem}>
          <View style={styles.smallIcon}>
            <Text>♟</Text>
          </View>

          <Text style={styles.benefitText}>
            Accurate Fit
          </Text>
        </View>


        <View style={styles.benefitItem}>
          <View style={styles.smallIcon}>
            <Text>♙</Text>
          </View>

          <Text style={styles.benefitText}>
            Better Looks
          </Text>
        </View>


        <View style={styles.benefitItem}>
          <View style={styles.smallIcon}>
            <Text>✦</Text>
          </View>

          <Text style={styles.benefitText}>
            More Confidence
          </Text>
        </View>

      </View>

    </View>
  );
};

export default MeasurementCard;

const styles = {

  cardWrapper: {
    width: 215,
    height: 280,

    borderRadius: 20,
    overflow: 'hidden',

    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.65)',

    padding: 20,

    backgroundColor: 'rgba(255,255,255,0.15)',

   
  },

  

  scanIcon: {
    width: 52,
    height: 52,

    borderRadius: 26,

    backgroundColor: '#07583B',

    alignItems: 'center',
    justifyContent: 'center',
  },

  scanSymbol: {
    color: '#FFFFFF',
    fontSize: 25,
  },

  aiTitle: {
    marginTop: 12,

    fontSize: 12,
    fontWeight: '600',

    color: '#242424',

    zIndex: 2,
  },

  degree: {
    fontSize: 12,
    fontWeight: '600',

    color: '#242424',

    marginTop: 2,

    zIndex: 2,
  },

  bodyArea: {
    position: 'absolute',

    right: 15,
    top: 45,

    width: 80,
    height: 110,

    alignItems: 'center',
    justifyContent: 'center',

    zIndex: 2,
  },

  bodyIcon: {
    fontSize: 65,

    color: 'rgba(80,120,140,0.30)',
  },

  benefits: {
    marginTop: 15,

    gap: 8,

    zIndex: 2,
  },

  benefitItem: {
    height: 38,

    borderRadius: 20,

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 7,

    backgroundColor: 'rgba(255,255,255,0.55)',

    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.75)',
  },

  smallIcon: {
    width: 28,
    height: 28,

    borderRadius: 14,

    backgroundColor: 'rgba(255,255,255,0.9)',

    alignItems: 'center',
    justifyContent: 'center',

    marginRight: 8,
  },

  benefitText: {
    fontSize: 11,

    color: '#333',

    fontWeight: '500',
  },

};