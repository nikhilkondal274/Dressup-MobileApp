import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import DownArrow from '../assets/Icons/DownArrow.svg'


const CraftsmanshipDetails = () => {

  const [isOpen, setIsOpen] = useState(true);

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <TouchableOpacity
        style={styles.header}
        activeOpacity={0.7}
        onPress={() => setIsOpen(!isOpen)}
      >

        <Text style={styles.heading}>
          Craftsmanship & Details
        </Text>

        <Text
          style={[
            styles.arrow,
            !isOpen && styles.arrowClosed,
          ]}
        >
         <DownArrow/>
        </Text>

      </TouchableOpacity>


      {/* CONTENT */}
      {isOpen && (
        <View style={styles.content}>

          {/* Description */}
          <Text style={styles.description}>
            A breathtaking festive ensemble curated in high-grade
            pure mulberry silk. Handcrafted by master artisans with
            traditional Zardozi gold thread embroidery, reflecting
            timeless heritage and premium luxury.
          </Text>


          {/* DETAILS */}

          <View style={styles.detailsList}>

            <View style={styles.detailRow}>
              <Text style={styles.bullet}>•</Text>

              <Text style={styles.detailText}>
                <Text style={styles.bold}>Material: </Text>
                100% Pure Mulberry Silk
              </Text>
            </View>


            <View style={styles.detailRow}>
              <Text style={styles.bullet}>•</Text>

              <Text style={styles.detailText}>
                <Text style={styles.bold}>Occasion: </Text>
                Grand Wedding / Festive Wear
              </Text>
            </View>


            <View style={styles.detailRow}>
              <Text style={styles.bullet}>•</Text>

              <Text style={styles.detailText}>
                <Text style={styles.bold}>Work: </Text>
                Traditional Zardozi Hand Embroidery
              </Text>
            </View>


            <View style={styles.detailRow}>
              <Text style={styles.bullet}>•</Text>

              <Text style={styles.detailText}>
                <Text style={styles.bold}>Care: </Text>
                Professional Dry Clean Only
              </Text>
            </View>

          </View>


          {/* READ MORE */}
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.readMoreButton}
          >
            <Text style={styles.readMore}>
              Read More Details
            </Text>
          </TouchableOpacity>

        </View>
      )}

    </View>
  );
};


export default CraftsmanshipDetails;


const styles = StyleSheet.create({

  container: {
    backgroundColor: '#FFFFFF',

    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEAE5', 
  },


  /* HEADER */

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  heading: {
    fontSize: 20,
    lineHeight: 30,
    fontFamily:"serif",
    color: '#211E1B',

    // Add your luxury serif font
    // fontFamily: 'CormorantGaramond-SemiBold',
  },

  arrow: {
    fontSize: 30,
    color: '#1F252B',

    transform: [
      { rotate: '0deg' },
    ],
  },

  arrowClosed: {
    transform: [
      { rotate: '180deg' },
    ],
  },


  /* CONTENT */

  content: {
    marginTop: 16,
  },


  /* DESCRIPTION */

  description: {
    fontSize: 13,
    lineHeight: 24,

    fontWeight: '400',

    color: '#66625F',
  },


  /* DETAILS LIST */

  detailsList: {
    marginTop: 16,
    gap: 10,
  },

  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  bullet: {
    width: 17,

    fontSize: 16,
    lineHeight: 22,

    color: '#D18B16',
  },

  detailText: {
    flex: 1,

    fontSize: 15,

    color: '#66625F',
  },

  bold: {
    fontWeight: '700',
    color: '#24211F',
  },


  /* READ MORE */

  readMoreButton: {
    alignSelf: 'flex-start',
    marginTop: 20,
  },

  readMore: {
    fontSize: 15,
    fontWeight: '500',

    color: '#C87D0B',

    textDecorationLine: 'underline',
  },

});