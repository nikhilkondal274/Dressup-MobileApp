import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import Share from '../assets/Icons/Share.svg'









interface ProfileAccountCardProps {
  name?: string;
  email?: string;
  initial?: string;
  onSharePress?: () => void;
}

const ProfileAccountCard: React.FC<ProfileAccountCardProps> = ({
  name = 'Priya Sharma',
  email = 'priya.sharma@gmail.com',
  initial = 'P',
  onSharePress,
}) => {





  return (
    <View style={styles.card}>

      {/* Right Decorative Circle */}
      <View style={styles.rightCircle} />

      {/* Left Content */}
      <View style={styles.profileSection}>

        {/* Avatar */}
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {initial}
          </Text>
        </View>

        {/* User Details */}
        <View style={styles.userInfo}>
          <Text
            style={styles.name}
            numberOfLines={1}
          >
            {name}
          </Text>

          <Text
            style={styles.email}
            numberOfLines={1}
          >
            {email}
          </Text>
        </View>

      </View>


      {/* Share Button */}
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onSharePress}
        style={styles.shareButton}
      >
        {/* Temporary share icon */}
        <Share/>
      </TouchableOpacity>

    </View>
  );
};

export default ProfileAccountCard;


const styles = StyleSheet.create({

  card: {
    width: '100%',
    height: 88,

    backgroundColor: '#003F2D',

    borderRadius: 12,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    paddingLeft: 24,
    paddingRight: 10,

    overflow: 'hidden',
  },


  // ===============================
  // PROFILE
  // ===============================

  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',

    flex: 1,

    zIndex: 2,
  },


  // ===============================
  // AVATAR
  // ===============================

  avatar: {
    width: 54,
    height: 54,

    borderRadius: 42,

    backgroundColor: '#F0DFB4',

    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#003F2D',
  },


  // ===============================
  // USER DETAILS
  // ===============================

  userInfo: {
    marginLeft: 14,

    flex: 1,
  },

  name: {
    fontFamily: 'serif',

    fontSize: 18,
    lineHeight: 20,

    fontWeight: '500',

    color: '#FFFFFF',
  },

  email: {
    fontSize: 12,

    color: 'rgba(255,255,255,0.65)',

    marginTop: 4,
  },


  // ===============================
  // RIGHT DECORATION
  // ===============================

  rightCircle: {
    position: 'absolute',

    width: 120,
    height: 120,

    borderRadius: 73,

    right: -38,
    top: -55,

    backgroundColor: 'rgba(239,223,180,0.22)',
  },


  // ===============================
  // SHARE
  // ===============================

  shareButton: {
    width: 48,
    height: 48,

    justifyContent: 'center',
    alignItems: 'center',

    zIndex: 3,
  },

  shareIcon: {
    width: 22,
    height: 22,

    position: 'relative',
  },

  shareDot: {
    position: 'absolute',

    width: 8,
    height: 8,

    borderRadius: 4,

    borderWidth: 2,
    borderColor: '#F0DFB4',

    zIndex: 2,
  },

  dotTop: {
    right: 2,
    top: 1,
  },

  dotLeft: {
    left: 2,
    top: 12,
  },

  dotBottom: {
    right: 2,
    bottom: 1,
  },

  lineTop: {
    position: 'absolute',

    width: 17,
    height: 2,

    backgroundColor: '#F0DFB4',

    left: 8,
    top: 10,

    transform: [
      { rotate: '-30deg' },
    ],
  },

  lineBottom: {
    position: 'absolute',

    width: 17,
    height: 2,

    backgroundColor: '#F0DFB4',

    left: 8,
    bottom: 9,

    transform: [
      { rotate: '30deg' },
    ],
  },

});