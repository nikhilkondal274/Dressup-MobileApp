import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import BackArrow from '../assets/Icons/BackArrow.svg';


const OrderSumHeader = ({
  navigation,
  currentStep = 2,
}) => {

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>

        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.7}
          onPress={() => navigation.goBack()}
        >
          <BackArrow
            width={30}
            height={30}
          />
        </TouchableOpacity>


        <Text style={styles.title}>
          Order Summary
        </Text>

      </View>


      {/* STEPS */}
      <View style={styles.stepsContainer}>

        {/* STEP CIRCLES + LINES */}

        <View style={styles.progressRow}>

          {/* STEP 1 */}
          <View
            style={[
              styles.stepCircle,
              currentStep >= 1 && styles.completedCircle,
            ]}
          >
            <Text style={styles.check}>
              ✓
            </Text>
          </View>


          {/* LINE 1 */}
          <View
            style={[
              styles.line,
              currentStep >= 2 && styles.activeLine,
            ]}
          />


          {/* STEP 2 */}
          <View
            style={[
              styles.stepCircle,
              currentStep === 2 && styles.activeCircle,
            ]}
          >
            <Text
              style={[
                styles.stepNumber,
                currentStep === 2 && styles.activeNumber,
              ]}
            >
              2
            </Text>
          </View>


          {/* LINE 2 */}
          <View
            style={[
              styles.line,
              currentStep >= 3 && styles.activeLine,
            ]}
          />


          {/* STEP 3 */}
          <View
            style={[
              styles.stepCircle,
              currentStep === 3 && styles.activeCircle,
            ]}
          >
            <Text
              style={[
                styles.stepNumber,
                currentStep === 3 && styles.activeNumber,
              ]}
            >
              3
            </Text>
          </View>

        </View>


        {/* STEP LABELS */}

        <View style={styles.labelsRow}>

          <Text
            style={[
              styles.label,
              currentStep >= 1 && styles.completedLabel,
            ]}
          >
            Address
          </Text>


          <Text
            style={[
              styles.label,
              currentStep === 2 && styles.activeLabel,
            ]}
          >
            Order Summary
          </Text>


          <Text
            style={[
              styles.label,
              currentStep === 3 && styles.activeLabel,
            ]}
          >
            Payment
          </Text>

        </View>

      </View>

    </View>
  );
};


export default OrderSumHeader;



const styles = StyleSheet.create({

  container: {
    backgroundColor: '#FFFFFF',

    paddingBottom: 25,

    borderBottomWidth: 1,
    borderBottomColor: '#EEEAE5',
  },


  /* HEADER */

  header: {
    height: 62,

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 24,

    position: 'relative',
  },


  backButton: {
    width: 44,
    height: 44,

    justifyContent: 'center',
    alignItems: 'center',

    zIndex: 10,
  },


  title: {
    position: 'absolute',

    left: 0,
    right: 0,

    textAlign: 'center',

    fontSize: 27,
    lineHeight: 34,

    color: '#211E1B',

    // Use your luxury font
    // fontFamily: 'CormorantGaramond-SemiBold',
  },


  /* STEPS */

  stepsContainer: {
    marginTop: 18,

    paddingHorizontal: 85,
  },


  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },


  /* CIRCLE */

  stepCircle: {
    width: 39,
    height: 39,

    borderRadius: 20,

    borderWidth: 1.5,
    borderColor: '#D8D8D8',

    backgroundColor: '#FFFFFF',

    justifyContent: 'center',
    alignItems: 'center',
  },


  completedCircle: {
    backgroundColor: '#A9C1BA',
    borderColor: '#064B3B',
  },


  activeCircle: {
    width: 54,
    height: 54,

    borderRadius: 27,

    backgroundColor: '#064B3B',
    borderColor: '#064B3B',
  },


  /* NUMBER */

  stepNumber: {
    fontSize: 18,
    color: '#BABABA',
  },


  activeNumber: {
    fontSize: 22,
    color: '#FFFFFF',
  },


  check: {
    fontSize: 21,
    color: '#064B3B',
  },


  /* CONNECTING LINE */

  line: {
    flex: 1,

    height: 2,

    backgroundColor: '#B8B8B8',

    marginHorizontal: 14,
  },


  activeLine: {
    backgroundColor: '#064B3B',
  },


  /* LABELS */

  labelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',

    marginTop: 10,

    marginHorizontal: -20,
  },


  label: {
    width: 100,

    textAlign: 'center',

    fontSize: 14,

    color: '#B6B6B6',
  },


  completedLabel: {
    color: '#064B3B',
  },


  activeLabel: {
    color: '#064B3B',

    fontWeight: '600',
  },

});