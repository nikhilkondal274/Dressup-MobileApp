import {
  View,
  Text,
  StyleSheet,
  Image
} from 'react-native';
  




import Scantag from '../assets/Icons/Scantag.svg';
import Top from '../assets/Icons/Top.svg';
import Tick from '../assets/Icons/Tick.svg';
import More from '../assets/Icons/More.svg';

import LinearGradient from 'react-native-linear-gradient';






const MeasurementCard = () => {
  return (
    <View style={styles.cardWrapper}>

      {/* <BlurView
        style={StyleSheet.absoluteFill}
        blurType="light"
        blurAmount={2}
        reducedTransparencyFallbackColor="rgba(255,255,255,0.75)"
      /> */}

      {/* Transparent Glass Overlay */}
      <View style={styles.glassOverlay} />

      {/* Scan Icon */}
      <View style={styles.scanIcon}>

        <Scantag width={24} height={24}/>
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

          <Image
            source={require('../assets/Images/AiMeasure.png')}
            style={{
              width: 70,
              height: 100,
              resizeMode: 'contain',
            }}
          />
        


        </View>




      {/* Benefits */}
      <View style={styles.benefits}>

        <View style={styles.benefitItem}>
          <LinearGradient
    colors={[
      'rgba(255,255,255,0.4)',
      'rgba(255,255,255,0.1)',
      'rgba(255,255,255,0.0)',
      'rgba(255,255,255,0.0)',
    ]}
    locations={[0, 0.4, 0.75, 1]}
    start={{ x: 0, y: 0.5 }}
    end={{ x: 1, y: 0.5 }}
    style={StyleSheet.absoluteFill}
  />
          <View style={styles.smallIcon}>
            <Top/>
          </View>

          <Text style={styles.benefitText}>
            Accurate Fit
          </Text>
        </View>


        <View style={styles.benefitItem}>
          <LinearGradient
    colors={[
      'rgba(255,255,255,0.4)',
      'rgba(255,255,255,0.1)',
      'rgba(255,255,255,0.0)',
      'rgba(255,255,255,0.0)',
    ]}
    locations={[0, 0.4, 0.75, 1]}
    start={{ x: 0, y: 0.5 }}
    end={{ x: 1, y: 0.5 }}
    style={StyleSheet.absoluteFill}
  />
          <View style={styles.smallIcon}>
            <Tick/>
          </View>

          <Text style={styles.benefitText}>
            Better Looks
          </Text>
        </View>





        <View style={styles.benefitItem}>
          <LinearGradient
    colors={[
      'rgba(255,255,255,0.4)',
      'rgba(255,255,255,0.1)',
      'rgba(255,255,255,0.0)',
      'rgba(255,255,255,0.0)',
    ]}
    locations={[0, 0.4, 0.75, 1]}
    start={{ x: 0, y: 0.5 }}
    end={{ x: 1, y: 0.5 }}
    style={StyleSheet.absoluteFill}
  />
          <View style={styles.smallIcon}>
            <More/>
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

const styles = StyleSheet.create({

  cardWrapper: {
    width: 205,
    height: 235,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(240, 238, 237, 0.4)',
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
  },

  glassOverlay: {
    ...StyleSheet.absoluteFill,
  },

  scanIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#07583B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scanSymbol: {
    color: '#FFFFFF',
    fontSize: 20,
  },
  aiTitle: {
    marginTop: 10,
    fontSize: 11,
    fontFamily: 'Manrope-SemiBold',
    color: '#171717',
  },
  degree: {
    fontSize: 11,
    fontFamily: 'Manrope-SemiBold',
    color: '#171717',
    marginTop: 2,
    zIndex: 2,
  },

  bodyArea: {
    position: 'absolute',
    right: 10,
    top: 15,
    width: 70,
    height: 90,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  bodyIcon: {
    fontSize: 65,
    color: 'rgba(80,120,140,0.30)',
  },
  benefits: {
    marginTop: 10,
    gap: 6,
    zIndex: 2,
  },

benefitItem: {
  width: 170,
  height: 32,
  borderRadius: 16,
  overflow: 'hidden',
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 4,
},
smallIcon: {
  width: 24,
  height: 24,
  borderRadius: 12,
  backgroundColor: '#FFFFFF',
  alignItems: 'center',
  justifyContent: 'center',
  marginRight: 8,
  elevation: 3,

  shadowColor: '#000',
  shadowOpacity: 0.12,
  shadowRadius: 5,
  shadowOffset: {
    width: 0,
    height: 2,
  },
},

  benefitText: {
    fontSize: 12,
    color: '#171717',
    fontFamily: 'Manrope-Medium',
  },

});