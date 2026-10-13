import React from 'react';
import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

interface CoupleTwinningProps {
  image?: any;
  onPress?: () => void;
}

const CoupleTwinning: React.FC<CoupleTwinningProps> = ({ image, onPress }) => {


  return (
    <View style={styles.container}>

      {/* Section Heading */}
      <Text style={styles.heading}>
        Couple Twinning
      </Text>

      {/* Banner */}
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={onPress}
      >
        <ImageBackground
          source={image}
          style={styles.banner}
          imageStyle={styles.bannerImage}
        >

          {/* Dark Left Overlay */}
          <View style={styles.overlay} />

          {/* Content */}
          <View style={styles.content}>

            <Text style={styles.category}>
              BRIDE & GROOM
            </Text>

            <Text style={styles.title}>
              The Royal Emerald{'\n'}
              Couple Set
            </Text>

            <View style={styles.offerBadge}>
              <Text style={styles.offerText}>
                10% BUNDLE SAVING
              </Text>
            </View>

          </View>

        </ImageBackground>
      </TouchableOpacity>

    </View>
  );
};

export default CoupleTwinning;


const styles = StyleSheet.create({

  container: {
    marginTop: 20,
    paddingHorizontal: 20,
  },

  heading: {
    fontSize: 24,
    color: '#211E1B',
    marginBottom: 14,
    fontFamily:'serif',

    // Use your Dresside luxury font
    // fontFamily: 'CormorantGaramond-SemiBold',
  },

  banner: {
    width: '100%',
    height: 181,

    justifyContent: 'center',
    overflow: 'hidden',
  },

  bannerImage: {
    borderRadius: 12,
  },

  

  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },

  content: {
    width: '65%',
    paddingLeft: 24,
    zIndex: 2,
  },

  category: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 2,

    color: '#D8B33F',

    marginBottom: 8,
  },

  title: {
    fontSize: 20,
    marginBottom:18,
    color: '#FFFFFF',
    fontFamily:'serif', 
    fontWeight:"600",
  },

  offerBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#D6B13E',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 25,
  },

  offerText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1.2,
  },

});