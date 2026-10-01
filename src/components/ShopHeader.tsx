import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
} from 'react-native';

import Search from '../assets/Icons/Search.svg';

const ShopHeader = () => {
  return (
    <View style={styles.container}>

      {/* Heading */}
      <Text style={styles.heading}>Shop</Text>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Search
          width={24}
          height={24}
        />

        <TextInput
          style={styles.input}
          placeholder="Search style and design..."
          placeholderTextColor="#77736D"
        />
      </View>

    </View>
  );
};

export default ShopHeader;

const styles = StyleSheet.create({

  container: {
    paddingHorizontal: 20,
    paddingTop: 18,
    backgroundColor: '#FFFDF9',
    marginTop:28,
  },

  heading: {
    fontSize: 24,
    fontWeight: '400',
    color: '#211F1C',
    fontFamily: 'serif',
    marginBottom:16,
  },

  searchContainer: {
    height: 48,

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 20,

    backgroundColor: '#FFFFFF',

    borderWidth: 0.5,
    borderColor: '#E6E0D8',

    borderRadius: 30,

    gap: 8,
  },

  input: {
    flex: 1,

    fontSize: 14,
    color: '#211F1C',

    paddingVertical: 0,
  },

});