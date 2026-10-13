import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';


export interface ColorItem {
  id: number;
  name: string;
  color: string;
  light?: boolean;
}

interface ColorSelectorProps {
  colors?: ColorItem[];
  defaultColor?: ColorItem;
  onColorChange?: (color: ColorItem) => void;
}

const ColorSelector: React.FC<ColorSelectorProps> = ({
  colors = [],
  defaultColor,
  onColorChange,
}) => {
  const [selectedColor, setSelectedColor] = useState<ColorItem | undefined>(
    defaultColor || colors[0]
  );

  const handleColorPress = (item: ColorItem) => {
    setSelectedColor(item);
    onColorChange?.(item);
  };


  return (
    <View style={styles.container}>

      {/* Selected Color Name */}
      <View style={styles.titleRow}>

        <Text style={styles.label}>
          Color:
        </Text>

        <Text style={styles.colorName}>
          {selectedColor?.name}
        </Text>

      </View>


      {/* Color Options */}
      <View style={styles.colorsRow}>

        {colors.map((item) => {

          const isSelected =
            selectedColor?.id === item.id;

          return (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.8}
              onPress={() => handleColorPress(item)}
              style={[
                styles.colorWrapper,
                isSelected && styles.selectedWrapper,
              ]}
            >

              <View
                style={[
                  styles.colorCircle,
                  {
                    backgroundColor: item.color,
                  },

                  // Light colors ko visible border
                  item.light && styles.lightColorBorder,
                ]}
              />

            </TouchableOpacity>
          );
        })}

      </View>

    </View>
  );
};


export default ColorSelector;


const styles = StyleSheet.create({

  container: {
    backgroundColor: '#FFFFFF',

    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 18,
    borderTopWidth: 1,
    borderTopColor: '#E8E5E0',
    borderBottomWidth: 1,
    borderBottomColor: '#E8E5E0',
    marginTop:32,
  },


  /* TITLE */

  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  label: {
    fontSize: 18,
    fontWeight: '600',
    color: '#161616',
  },

  colorName: {
    fontSize: 18,
    fontWeight: '400',
    color: '#686868',

    marginLeft: 5,
  },


  /* COLORS */

  colorsRow: {
    flexDirection: 'row',
    alignItems: 'center',

    gap: 8,

    marginTop: 25,
  },


  /* Outer selection ring */

  colorWrapper: {
    width: 34,
    height: 34,

    borderRadius: 28,

    justifyContent: 'center',
    alignItems: 'center',

    
  },

  selectedWrapper: {
    borderColor: '#D28B1B',
    borderWidth:1,
  },


  /* Actual color */

  colorCircle: {
    width: 30,
    height: 30,

    borderRadius: 25,
  },

  lightColorBorder: {
    borderWidth: 1,
    borderColor: '#D9D7D2',
  },

});