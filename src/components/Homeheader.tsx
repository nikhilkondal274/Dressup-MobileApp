import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import Notification from '../assets/Icons/Notification.svg';







interface HomeheaderProps {
  name?: string;
  onNotificationPress?: () => void;
  onProfilePress?: () => void;
}

const Homeheader: React.FC<HomeheaderProps> = ({
  name = 'Priya',
  onNotificationPress,
  onProfilePress,
}) => {




  return (
    <View style={styles.container}>

      {/* Left Content */}
      <View style={styles.content}>
        <Text style={styles.welcomeText}>
          WELCOME BACK
        </Text>

        <Text style={styles.nameText}>
          Namaste, {name}
        </Text>
      </View>




      {/* Right Icons */}
      <View style={styles.rightSection}>

        {/* Notification */}
        <TouchableOpacity
          style={styles.notificationButton}
          onPress={onNotificationPress}
          activeOpacity={0.7}
        >
          <Notification width={28} height={28} fill="#004D35" />

          <View style={styles.notificationDot} />
        </TouchableOpacity>




        {/* Profile */}
        <TouchableOpacity
          style={styles.profileButton}
          onPress={onProfilePress}
          activeOpacity={0.8}
        >
          <Text style={styles.profileText}>
            {name?.charAt(0)?.toUpperCase()}
          </Text>
        </TouchableOpacity>

      </View>
      

      {/* Bottom Line */}
      <View style={styles.divider} />

    </View>
  );


};

export default Homeheader;






const styles = StyleSheet.create({

  container: {
    paddingHorizontal: 32,
    paddingTop: 14,
    paddingBottom: 20,
    backgroundColor: '#FFFDF9',
    position: 'relative',
    flexDirection:'row',
    justifyContent:"space-between",
  },

  content: {
    flex: 1,
  },

  welcomeText: {
    fontSize: 11,
    letterSpacing: 2.5,
    color: '#D49A48',
    fontWeight: '500',
    marginBottom: 6,
  },

  nameText: {
    fontSize: 24,
    color: '#282421',

    // Add your luxury font here
    fontFamily: 'serif',
  },

 rightSection: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 22,
},

  notificationButton: {
    width: 28,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },

  notificationDot: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E14A3B',
    right: 1,
    top: 6,
  },

  profileButton: {
    width: 30,
    height: 30,
    borderRadius: 19,
    backgroundColor: '#004D35',
    justifyContent: 'center',
    alignItems: 'center',
  },

  profileText: {
    fontSize: 17,
    color: '#FFFFFF',
    fontWeight: '500',
  },

  divider: {
    position: 'absolute',
    bottom: 0,
    left: 24,
    right: 24,
    height: 1,
    backgroundColor: '#EEEAE4',
  },

});