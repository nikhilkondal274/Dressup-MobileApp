import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

// Apne SVG paths ke according change kar lena
import ExploreIcon from '../assets/Icons/Explore.svg';
import CatalogIcon from '../assets/Icons/Catalog.svg';
import ScanIcon from '../assets/Icons/Scantag.svg';
import FamilyIcon from '../assets/Icons/Family.svg';
import AccountIcon from '../assets/Icons/Account.svg';


const BottomNavbar = ({
  activeTab = 'Explore',
  onExplorePress,
  onCatalogPress,
  onScanPress,
  onFamilyPress,
  onAccountPress,
}) => {

  return (
    <View style={styles.wrapper}>

      {/* Main Navbar */}
      <View style={styles.navbar}>

        {/* Explore */}
        <TouchableOpacity
          style={styles.tab}
          activeOpacity={0.7}
          onPress={onExplorePress}
        >
          <ExploreIcon
            width={25}
            height={25}
          />

          <Text
            style={[
              styles.tabText,
              activeTab === 'Explore' && styles.activeText,
            ]}
          >
            EXPLORE
          </Text>
        </TouchableOpacity>


        {/* Catalog */}
        <TouchableOpacity
          style={styles.tab}
          activeOpacity={0.7}
          onPress={onCatalogPress}
        >
          <CatalogIcon
            width={25}
            height={25}
          />

          <Text
            style={[
              styles.tabText,
              activeTab === 'Catalog' && styles.activeText,
            ]}
          >
            CATALOG
          </Text>
        </TouchableOpacity>


        {/* Empty space for center button */}
        <View style={styles.centerSpace} />


        {/* Family */}
        <TouchableOpacity
          style={styles.tab}
          activeOpacity={0.7}
          onPress={onFamilyPress}
        >
          <FamilyIcon
            width={27}
            height={27}
          />

          <Text
            style={[
              styles.tabText,
              activeTab === 'Family' && styles.activeText,
            ]}
          >
            FAMILY
          </Text>
        </TouchableOpacity>


        {/* Account */}
        <TouchableOpacity
          style={styles.tab}
          activeOpacity={0.7}
          onPress={onAccountPress}
        >
          <AccountIcon
            width={25}
            height={25}
          />

          <Text
            style={[
              styles.tabText,
              activeTab === 'Account' && styles.activeText,
            ]}
          >
            ACCOUNT
          </Text>
        </TouchableOpacity>

      </View>


      {/* Center AI Scan Button */}
      <TouchableOpacity
        style={styles.scanButton}
        activeOpacity={0.9}
        onPress={onScanPress}
      >
        <ScanIcon
          width={42}
          height={42}
        />
      </TouchableOpacity>

    </View>
  );
};


export default BottomNavbar;


const styles = StyleSheet.create({

  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,

    height: 100,

    justifyContent: 'flex-end',
  },


  /* NAVBAR */

  navbar: {
    height: 82,

    backgroundColor: '#FFFFFF',

    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',

    paddingHorizontal: 12,

    // Android shadow
    elevation: 15,

    // iOS shadow
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 12,
  },


  /* NORMAL TAB */

  tab: {
    flex: 1,
    height: 70,

    justifyContent: 'center',
    alignItems: 'center',

    gap: 7,
  },

  tabText: {
    fontSize: 11,
    fontWeight: '500',

    color: '#999999',

    letterSpacing: 0.7,
  },

  activeText: {
    color: '#004D35',
    fontWeight: '700',
  },


  /* SPACE FOR CENTER BUTTON */

  centerSpace: {
    width: 78,
  },


  /* CENTER SCAN */

  scanButton: {
    position: 'absolute',

    top: 0,
    alignSelf: 'center',

    width: 100,
    height: 100,

    borderRadius: 50,

    backgroundColor: '#E7C985',

    borderWidth: 4,
    borderColor: '#FFFFFF',

    justifyContent: 'center',
    alignItems: 'center',

    // Android
    elevation: 14,

    // iOS
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.22,
    shadowRadius: 8,

    zIndex: 10,
  },

});