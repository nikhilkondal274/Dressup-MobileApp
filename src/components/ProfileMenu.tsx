import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import Cart from '../assets/Icons/Cart.svg';
import InchTape from '../assets/Icons/InchTape.svg';
import O2 from '../assets/Icons/O2.svg';
import Setting from '../assets/Icons/Setting.svg';

interface ProfileMenuProps {
  navigation?: any;
}

const ProfileMenu: React.FC<ProfileMenuProps> = ({ navigation }) => {

  const menuItems = [
    {
      id: '1',
      title: 'Cart',
      subtitle: '3 items. ₹2,04,000',
      Icon: Cart,
      screen: 'CartScreen',
    },
    {
      id: '2',
      title: 'Measurements',
      subtitle: '4 saved profiles',
      Icon: InchTape,
      screen: 'MeasurementScreen',
    },
    {
      id: '3',
      title: 'Order History',
      subtitle: '3 past orders',
      Icon: O2,
      screen: 'OrderHistory',
    },
    {
      id: '4',
      title: 'Settings',
      subtitle: 'Notifications, privacy',
      Icon: Setting,
      screen: 'SettingsScreen',
    },
  ];

  return (
    <View style={styles.container}>

      {menuItems.map(item => {

        const Icon = item.Icon;

        return (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            activeOpacity={0.7}
            onPress={() => {
              if (navigation) {
                navigation.navigate(item.screen);
              }
            }}
          >

            <Icon
              width={24}
              height={24}
            />

            <View style={styles.textContainer}>

              <Text style={styles.title}>
                {item.title}
              </Text>

              <Text
                style={styles.subtitle}
                numberOfLines={1}
              >
                {item.subtitle}
              </Text>

            </View>

          </TouchableOpacity>
        );
      })}

    </View>
  );
};

export default ProfileMenu;


const styles = StyleSheet.create({

  container: {
    width: '100%',

    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',

    rowGap: 16,

    marginTop: 24,
  },

  card: {
    width: '48%',
    height: 62,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8B45C',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },



  textContainer: {
    flex: 1,
    marginLeft: 8,
    
  },

  title: {
    fontSize: 13,
    fontWeight: '700',

    color: '#4A4A4A',

    marginBottom: 3,
  },

  subtitle: {
    fontSize: 11,
    fontWeight: '400',
    color: '#85817D',
  },

});