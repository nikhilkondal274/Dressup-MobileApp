import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import BackArrow from '../assets/Icons/BackArrow.svg';
import Tickk from '../assets/Icons/Tickk.svg'

interface OrderSumHeaderProps {
  navigation?: any;
  currentStep?: number;
}

const OrderSumHeader: React.FC<OrderSumHeaderProps> = ({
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

    <View style={styles.progressRow}>

    {/* STEP 1 */}
    <View style={styles.stepItem}>

      <View style={styles.circleSlot}>
        <View
          style={[
            styles.stepCircle,
            currentStep > 1 && styles.completedCircle,
            currentStep === 1 && styles.activeCircle,
          ]}
        >
          {currentStep > 1 ? (
            <Tickk width={18} height={18} />
          ) : (
            <Text
              style={[
                styles.stepNumber,
                currentStep === 1 && styles.activeNumber,
              ]}
            >
              1
            </Text>
          )}
        </View>
      </View>

      <Text
        numberOfLines={1}
        style={[
          styles.stepLabel,
          currentStep >= 1 && styles.completedLabel,
          currentStep === 1 && styles.activeLabel,
        ]}
      >
        Address
      </Text>

    </View>


    {/* LINE 1 */}
    <View
      style={[
        styles.connector,
        currentStep >= 2 && styles.activeLine,
      ]}
    />


    {/* STEP 2 */}
    <View style={styles.stepItem}>

      <View style={styles.circleSlot}>
        <View
          style={[
            styles.stepCircle,
            currentStep > 2 && styles.completedCircle,
            currentStep === 2 && styles.activeCircle,
          ]}
        >
          {currentStep > 2 ? (
            <Tickk width={18} height={18} />
          ) : (
            <Text
              style={[
                styles.stepNumber,
                currentStep === 2 && styles.activeNumber,
              ]}
            >
              2
            </Text>
          )}
        </View>
      </View>

      <Text
        numberOfLines={1}
        style={[
          styles.stepLabel,
          currentStep >= 2 && styles.completedLabel,
          currentStep === 2 && styles.activeLabel,
        ]}
      >
        Order Summary
      </Text>

    </View>


    {/* LINE 2 */}
    <View
      style={[
        styles.connector,
        currentStep >= 3 && styles.activeLine,
      ]}
    />


    {/* STEP 3 */}
    <View style={styles.stepItem}>

      <View style={styles.circleSlot}>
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

      <Text
        numberOfLines={1}
        style={[
          styles.stepLabel,
          currentStep === 3 && styles.activeLabel,
        ]}
      >
        Payment
      </Text>

    </View>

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
  paddingHorizontal: 25,
},

progressRow: {
  flexDirection: 'row',
  alignItems: 'flex-start',
},

stepItem: {
  width: 105,
  alignItems: 'center',
},

circleSlot: {
  width: 48,
  height: 48,

  justifyContent: 'center',
  alignItems: 'center',
},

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

  borderRadius: 24,

  borderWidth: 2,
  borderColor: '#208870',

  backgroundColor: '#064B3B',
},

stepNumber: {
  fontSize: 18,
  fontWeight: '400',
  color: '#B7B7B7',
},

activeNumber: {
  fontSize: 24,
  color: '#FFFFFF',
},

connector: {
  flex: 1,

  height: 2,

  backgroundColor: '#CFCFCF',

  marginTop: 23,

  marginHorizontal: -18,
},

activeLine: {
  height: 3,
  backgroundColor: '#064B3B',
},

stepLabel: {
  marginTop: 9,

  fontSize: 14,
  lineHeight: 20,

  textAlign: 'center',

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