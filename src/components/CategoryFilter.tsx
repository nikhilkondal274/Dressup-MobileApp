import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

const categories = [
  'All',
  'Bridal',
  'Lehengas',
  'Indo Western',
  'Anarkalis',
];

const CategoryFilter = () => {

  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <View style={styles.container}>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {categories.map((item) => {

          const isActive = activeCategory === item;

          return (
            <TouchableOpacity
              key={item}
              activeOpacity={0.8}
              onPress={() => setActiveCategory(item)}
              style={[
                styles.categoryButton,
                isActive && styles.activeButton,
              ]}
            >

              <Text
                style={[
                  styles.categoryText,
                  isActive && styles.activeText,
                ]}
              >
                {item}
              </Text>

            </TouchableOpacity>
          );
        })}

      </ScrollView>

    </View>
  );
};

export default CategoryFilter;


const styles = StyleSheet.create({

  container: {
    marginTop: 20,
  },

  scrollContent: {
    paddingHorizontal: 20,
    gap: 8,
  },

  categoryButton: {
    height: 34,

    paddingHorizontal: 16,

    borderRadius: 20,

    backgroundColor: '#FFFFFF',

    borderWidth: 1,
    borderColor: '#E8E3DC',

    justifyContent: 'center',
    alignItems: 'center',
  },

  activeButton: {
    backgroundColor: '#004D35',
    borderColor: '#004D35',
  },

  categoryText: {
    fontSize: 13,
    fontWeight: '400',
    color: '#68635E',
  },

  activeText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },

});