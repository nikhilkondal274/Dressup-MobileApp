import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from '../screens/HomeScreen';
import CatalogScreen from '../screens/CatalogScreen';
import AIMeasurement from '../screens/AIMeasurement';
import FamilyScreen from '../screens/FamilyScreen';
import ProfileScreen from '../screens/ProfileScreen';

// Icons
import Explore from '../assets/Icons/Explore.svg';
import Catalog from '../assets/Icons/Catalog.svg';
import ScanIcon from '../assets/Icons/ScanIcon.svg';
import Family from '../assets/Icons/Family.svg';
import Profile from '../assets/Icons/Profile.svg';




const Tab = createBottomTabNavigator();


const ScanButton = ({ children, onPress }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={styles.scanButtonWrapper}
    >
      <View style={styles.scanButton}>
        {children}
      </View>
    </TouchableOpacity>
  );
};




const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: '#004D35',
        tabBarInactiveTintColor: '#999999',

        tabBarHideOnKeyboard: true,

        tabBarStyle: styles.tabBar,

        tabBarLabelStyle: styles.tabLabel,

        tabBarItemStyle: {
          paddingTop: 7,
        },

        tabBarIcon: ({ focused, color }) => {

          if (route.name === 'Explore') {
            return (
              <Explore
                width={28}
                height={28}
                color={color}
              />
            );
          }

          if (route.name === 'Catalog') {
            return (
              <Catalog
                width={25}
                height={25}
                color={color}
              />
            );
          }

          if (route.name === 'AIMeasurement') {
            return (
              <ScanIcon
                width={42}
                height={42}

                style={{top:8}}
              />
            );
          }

          if (route.name === 'Family') {
            return (
              <Family
                width={27}
                height={27}
                stroke={color}
              />
            );
          }

          if (route.name === 'Account') {
            return (
              <Profile
                width={25}
                height={25}
                stroke={color}
              />
            );
          }

          return null;
        },
      })}
    >

      {/* Explore */}
      <Tab.Screen
        name="Explore"
        component={HomeScreen}
        options={{
          tabBarLabel: 'EXPLORE',
        }}
      />


      {/* Catalog */}
      <Tab.Screen
        name="Catalog"
        component={CatalogScreen}
        options={{
          tabBarLabel: 'CATALOG',
        }}
      />


      {/* Center AI Scan */}
      <Tab.Screen
        name="AIMeasurement"
        component={AIMeasurement}
        options={{
          tabBarLabel: '',

          tabBarButton: (props) => (
            <ScanButton {...props} />
          ),
        }}
      />


      {/* Family */}
      <Tab.Screen
        name="Family"
        component={FamilyScreen}
        options={{
          tabBarLabel: 'FAMILY',
        }}
      />


      {/* Account */}
      <Tab.Screen
        name="Account"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'ACCOUNT',
        }}
      />

    </Tab.Navigator>
  );
};

export default BottomTabNavigator;


const styles = StyleSheet.create({

  // Main white navbar
  tabBar: {
    position: 'absolute',

    height: 82,

    backgroundColor: '#FFFFFF',

    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,

    borderTopWidth: 0,

    paddingTop: 7,
    paddingBottom: 8,

    elevation: 15,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 12,
  },


  // EXPLORE / CATALOG / FAMILY / ACCOUNT
  tabLabel: {
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 0.7,
  },


  // Center button position
  scanButtonWrapper: {
    top: -22,

    justifyContent: 'center',
    alignItems: 'center',
  },


  // Golden circle
  scanButton: {
    width: 80,
    height: 80,
    
    borderRadius: 40,

    backgroundColor: '#E7C985',

    borderWidth: 4,
    borderColor: '#FFFFFF',

    justifyContent: 'center',
    alignItems: 'center',

    elevation: 14,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.22,
    shadowRadius: 8,
  },

});