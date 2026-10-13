import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import SCANR from '../assets/Icons/SCANR.svg';
import RArrow from '../assets/Icons/RArrow.svg';

interface AiMeasureBannerProps {
  onPress?: () => void;
}

const AiMeasureBanner: React.FC<AiMeasureBannerProps> = ({ onPress }) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.9}
    >
      {/* Decorative Circles */}
      <View style={styles.topCircle} />
      <View style={styles.bottomCircle} />

      {/* Scan Icon */}
      <View style={styles.iconContainer}>
        <SCANR
          width={30}
          height={30}
        />
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>
          AI maps your silhouette
        </Text>

        <Text style={styles.description}>
          Capture 360 measurements in 60 seconds
        </Text>
      </View>

      {/* Arrow */}
      <View style={styles.arrowContainer}>

        
        <RArrow width={18} height={18} />
       
      </View>
    </TouchableOpacity>
  );
};

export default AiMeasureBanner;

const styles = StyleSheet.create({
  container: {
    top:26,
    width:'320',
    height: 78,
    marginHorizontal: 20,
    borderRadius: 14,
    backgroundColor: '#003F2C',

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 18,

    overflow: 'hidden',
  },

  iconContainer: {
    width: 54,
    height: 54,
    borderRadius: 44,

    backgroundColor: '#F4DFAD',

    justifyContent: 'center',
    alignItems: 'center',

    zIndex: 2,
  },

  content: {
    flex: 1,
    marginLeft: 10,
    zIndex: 2,
  },

  title: {
    fontSize: 14,
    fontWeight:'600',
    color: '#FFFFFF',
    fontFamily: 'serif',
    marginBottom: 5,
  },

  description: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.65)',
    fontWeight: '300',
  },

  arrowContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },

  // Decorative circle - top right
  topCircle: {
    position: 'absolute',
    width: 125,
    height: 125,
    borderRadius: 63,

    backgroundColor: 'rgba(197, 166, 62, 0.17)',

    right: -50,
    top: -60,
  },

  // Decorative circle - bottom right
  bottomCircle: {
    position: 'absolute',
    width: 95,
    height: 95,
    borderRadius: 48,

    backgroundColor: 'rgba(215, 178, 73, 0.12)',

    right: -15,
    bottom: -57,
  },
});