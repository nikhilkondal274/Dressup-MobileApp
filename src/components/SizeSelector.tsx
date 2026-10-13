import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';


interface SizeSelectorProps {
  sizes?: string[];
  defaultSize?: string;
  onSizeChange?: (size: string) => void;
  onSizeGuidePress?: () => void;
}

const SizeSelector: React.FC<SizeSelectorProps> = ({
  sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  defaultSize = 'S',
  onSizeChange,
  onSizeGuidePress,
}) => {

  const [selectedSize, setSelectedSize] = useState(defaultSize);


  const handleSizePress = (size: string) => {
    setSelectedSize(size);
    onSizeChange?.(size);
  };


  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>

        <Text style={styles.heading}>
          Select Size
        </Text>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onSizeGuidePress}
        >
          <Text style={styles.sizeGuide}>
            Size Guide
          </Text>
        </TouchableOpacity>

      </View>


      {/* SIZE OPTIONS */}
      <View style={styles.sizeRow}>

        {sizes.map((size) => {

          const isSelected = selectedSize === size;

          return (
            <TouchableOpacity
              key={size}
              activeOpacity={0.8}
              style={[
                styles.sizeButton,
                isSelected && styles.selectedSizeButton,
              ]}
              onPress={() => handleSizePress(size)}
            >

              <Text
                style={[
                  styles.sizeText,
                  isSelected && styles.selectedSizeText,
                ]}
              >
                {size}
              </Text>

            </TouchableOpacity>
          );
        })}

      </View>


      {/* MODEL INFO */}
      <Text style={styles.modelInfo}>
        * Model is wearing size S (Height 5'8", Bust 32")
      </Text>

    </View>
  );
};


export default SizeSelector;


const styles = StyleSheet.create({

  container: {
    backgroundColor: '#FFFFFF',

    paddingHorizontal: 24,
    paddingTop: 26,
    paddingBottom: 27,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEAE5',
  },


  /* HEADER */

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    marginBottom: 25,
  },

  heading: {
    fontSize: 20,
    fontWeight: '500',
    color: '#171717',
  },

  sizeGuide: {
    fontSize: 16,
    fontWeight: '400',

    color: '#C88416',

    textDecorationLine: 'underline',
  },


  /* SIZE BUTTONS */

  sizeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',

    gap: 9,
  },

  sizeButton: {
    flex: 1,

    height: 36,
    
    borderWidth: 1,
    borderColor: '#E4E0DB',

    borderRadius: 7,

    justifyContent: 'center',
    alignItems: 'center',

    backgroundColor: '#FFFFFF',
  },

  selectedSizeButton: {
    backgroundColor: '#084B3A',
    borderColor: '#084B3A',
  },

  sizeText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#171717',
  },

  selectedSizeText: {
    color: '#FFFFFF',
  },


  /* MODEL INFORMATION */

  modelInfo: {
    marginTop: 12,

    fontSize: 12,
    lineHeight: 21,

    fontWeight: '400',

    color: '#65615F',
  },

});