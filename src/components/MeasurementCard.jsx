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
      'rgba(255,255,255,0.85)',
      'rgba(255,255,255,0.55)',
      'rgba(255,255,255,0.15)',
      'rgba(255,255,255,0.00)',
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
      'rgba(255,255,255,0.85)',
      'rgba(255,255,255,0.55)',
      'rgba(255,255,255,0.15)',
      'rgba(255,255,255,0.00)',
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
      'rgba(255,255,255,0.85)',
      'rgba(255,255,255,0.55)',
      'rgba(255,255,255,0.15)',
      'rgba(255,255,255,0.00)',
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

const styles = {

  cardWrapper: {
    width: 215,
    height: 280,

    borderRadius: 20,
    overflow: 'hidden',

    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.32)',

    padding: 20,

    backgroundColor: 'rgba(238, 238, 238, 0.55)',

   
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
    top: 15,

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
  width: 175,
  height: 38,

  borderRadius: 20,
  overflow: 'hidden',

  flexDirection: 'row',
  alignItems: 'center',

  paddingHorizontal: 7,
},

smallIcon: {
  width: 30,
  height: 30,
  borderRadius: 15,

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
    fontSize: 11,

    color: '#333',

    fontWeight: '500',
  },

};