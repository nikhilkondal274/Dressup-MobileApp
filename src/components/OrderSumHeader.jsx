import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import BackArrow from '../assets/Icons/BackArrow.svg';
import Tickk from '../assets/Icons/Tickk.svg'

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
            width={28}
            height={28}
          />
        </TouchableOpacity>

        <Text style={styles.title}>
          Order Summary
        </Text>
      </View>


      {/* PROGRESS SECTION */}
      <View style={styles.stepsContainer}>

        {/* CIRCLES + LINES */}
        <View style={styles.progressRow}>

          {/* STEP 1 */}
          <View style={[
            styles.stepCircle,
            currentStep >= 1 && styles.completedCircle,
          ]}>
            <Tickk style={styles.check}/>
          </View>


          {/* LINE 1 */}
          <View style={[
            styles.line,
            currentStep >= 2 && styles.activeLine,
          ]} />


          {/* STEP 2 */}
          <View style={[
            styles.stepCircle,
            currentStep === 2 && styles.activeCircle,
          ]}>
            <Text style={[
              styles.stepNumber,
              currentStep === 2 && styles.activeNumber,
            ]}>
              2
            </Text>
          </View>


          {/* LINE 2 */}
          <View style={[
            styles.line,
            currentStep >= 3 && styles.activeLine,
          ]} />


          {/* STEP 3 */}
          <View style={[
            styles.stepCircle,
            currentStep === 3 && styles.activeCircle,
          ]}>
            <Text style={[
              styles.stepNumber,
              currentStep === 3 && styles.activeNumber,
            ]}>
              3
            </Text>
          </View>

        </View>


        {/* LABELS */}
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
    paddingBottom: 20,
    paddingTop: 28,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E5E0',
  },


  // =========================
  // HEADER
  // =========================

  header: {
    height: 82,

    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 24,

    position: 'relative',
  },

  backButton: {
    width: 44,
    height: 44,

    justifyContent: 'center',
    alignItems: 'flex-start',

    zIndex: 10,
  },

  title: {
    position: 'absolute',

    left: 0,
    right: 0,

    textAlign: 'center',

    fontSize: 24,
    lineHeight: 36,
    fontFamily:"serif",
    color: '#1F1D1A',
  },


  // =========================
  // PROGRESS
  // =========================

  stepsContainer: {
    marginTop: 5,
    paddingHorizontal: 50,
  },

  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },


  // =========================
  // CIRCLES
  // =========================

  stepCircle: {
    width: 30,
    height: 30,

    borderRadius: 10,

    borderWidth: 1.5,
    borderColor: '#D2D2D2',

    backgroundColor: '#FFFFFF',

    justifyContent: 'center',
    alignItems: 'center',
  },

  completedCircle: {
    backgroundColor: '#afc3bd94',
    borderColor: '#064B3B',
  },

  activeCircle: {
    width: 48,
    height: 48,
    borderRadius: 27,
    borderWidth:2,
    backgroundColor: '#064B3B',
    borderColor: '#208870',
  },


  // =========================
  // NUMBERS
  // =========================

  stepNumber: {
    fontSize: 18,
    fontWeight: '400',
    color: '#B7B7B7',
  },

  activeNumber: {
    fontSize: 24,
    color: '#FFFFFF',
  },

  check: {
    fontSize: 23,
    fontWeight: '400',
    color: '#064B3B',
  },


  // =========================
  // LINES
  // =========================

  line: {
    flex: 1,
    height: 2,
    borderRadius: 2,
    backgroundColor: '#cfcfcf',
    marginHorizontal: 14,
  },

  activeLine: {
    backgroundColor: '#064B3B',
    height: 3,

  },


  // =========================
  // LABELS
  // =========================

  labelsRow: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginTop: 9,

  // progress section ke bahar thoda extend karega
  marginHorizontal: -50,
},

label: {
  flex: 1,
  textAlign: 'center',

  fontSize: 14,
  lineHeight: 22,

  color: '#B7B7B7',
},

completedLabel: {
  color: '#064B3B',
},

activeLabel: {
  color: '#064B3B',
  fontWeight: '600',
},
});