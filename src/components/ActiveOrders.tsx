import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import Truckk from '../assets/Icons/Truckk.svg'
import Wtick from '../assets/Icons/Wtick.svg'
import GlowStar from '../assets/Icons/GlowStar.svg'






const ActiveOrders = ({

  productName = 'Noor Bridal Lehnga',
  orderId = 'ORDER #LOGO - 260907',
  type = 'CUTOM STITCHED',
  delivery = 'Estimated delivery : 12-14 days',


}) => {

  const steps = [
    {
      id: 1,
      label: 'Order Placed',
      status: 'completed',
    },
    {
      id: 2,
      label: 'Fabric Cut',
      status: 'completed',
    },
    {
      id: 3,
      label: 'Stitched by\nMaster Tailor',
      status: 'current',
    },
    {
      id: 4,
      label: 'QC Passed',
      status: 'pending',
      number: '4',
    },
    {
      id: 5,
      label: 'Dispatched',
      status: 'pending',
      number: '5',
    },
  ];

  return (
    <View style={styles.wrapper}>

      {/* Heading */}
      <Text style={styles.heading}>
        Active Orders
      </Text>


      {/* Order Card */}
      <View style={styles.card}>

        {/* ================= HEADER ================= */}

        <View style={styles.orderHeader}>

          <View style={styles.orderInfo}>

            <Text style={styles.productName}>
              {productName}
            </Text>

            <Text style={styles.orderId}>
              {orderId}
            </Text>

          </View>


          <View style={styles.typeBadge}>
            <Text style={styles.typeText}>
              {type}
            </Text>
          </View>

        </View>


        {/* ================= STEPS ================= */}

        <View style={styles.stepsContainer}>

          {steps.map(step => (

            <View
              key={step.id}
              style={styles.step}
            >

              <View
                style={[
                  styles.stepCircle,

                  step.status !== 'pending'
                    ? styles.activeCircle
                    : styles.pendingCircle,
                ]}
              >

                {/* Completed */}
                {step.status === 'completed' && (
                  <Wtick/>
                )}

                {/* Current */}
                {step.status === 'current' && (
                  <GlowStar/>
                )}

                {/* Pending */}
                {step.status === 'pending' && (
                  <Text style={styles.stepNumber}>
                    {step.number}
                  </Text>
                )}

              </View>


              <Text
                style={[
                  styles.stepLabel,

                  step.status !== 'pending'
                    ? styles.activeLabel
                    : styles.pendingLabel,
                ]}
              >
                {step.label}
              </Text>

            </View>

          ))}

        </View>


        {/* ================= PROGRESS ================= */}

        <View style={styles.progressTrack}>

          <View
            style={[
              styles.progressFill,
              {
                width: '58%',
              },
            ]}
          />

        </View>


        {/* ================= DELIVERY ================= */}

        <View style={styles.deliveryRow}>

          <Truckk/>

          <Text style={styles.deliveryText}>
            {delivery}
          </Text>

        </View>

      </View>

    </View>
  );
};

export default ActiveOrders;


const styles = StyleSheet.create({

  wrapper: {
    marginTop: 30,
  },


  // ================= HEADING =================

  heading: {
    fontFamily: 'serif',

    fontSize: 24,
    fontWeight: '400',

    color: '#181815',

    marginBottom: 16,
  },


  // ================= CARD =================

  card: {
    width: '100%',

    borderWidth: 1,
    borderColor: '#E8B85F',

    borderRadius: 12,

    backgroundColor: '#FFFFFF',

    paddingHorizontal: 23,
    paddingTop: 20,
    paddingBottom: 20,
  },


  // ================= HEADER =================

  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  orderInfo: {
    flex: 1,
  },

  productName: {
    fontSize: 18,
    lineHeight: 20,

    fontWeight: '600',

    color: '#222222',
  },

  orderId: {
    fontSize: 11,

    color: '#706C67',

    marginTop: 5,
  },


  // ================= BADGE =================

  typeBadge: {
    backgroundColor: '#F0F1F1',

    borderRadius: 20,

    paddingHorizontal: 12,
    paddingVertical: 8,

    marginTop: 2,
  },

  typeText: {
    fontSize: 9,

    fontWeight: '700',

    color: '#363636',

    letterSpacing: 0.5,
  },


  // ================= STEPS =================

  stepsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },

  step: {
    width: '22%',
    alignItems: 'center',
    marginLeft:-5,
  },

  stepCircle: {
    width: 36,
    height: 36,

    borderRadius: 27,

    justifyContent: 'center',
    alignItems: 'center',
  },

  activeCircle: {
    backgroundColor: '#004D35',

    borderWidth: 1,
    borderColor: '#004D35',
  },

  pendingCircle: {
    backgroundColor: '#FFFFFF',

    borderWidth: 1,
    borderColor: '#F0C987',
  },


  // ================= STEP ICONS =================

  check: {
    color: '#FFFFFF',

    fontSize: 27,

    fontWeight: '300',

    marginTop: -2,
  },

  sparkle: {
    color: '#FFFFFF',

    fontSize: 27,
  },

  stepNumber: {
    color: '#858585',

    fontSize: 17,

    fontWeight: '600',
  },


  // ================= STEP LABEL =================

  stepLabel: {
    textAlign: 'center',

    fontSize: 10,

    marginTop: 10,
  },

  activeLabel: {
    color: '#004D35',

    fontWeight: '600',
  },

  pendingLabel: {
    color: '#999999',

    fontWeight: '400',
  },


  // ================= PROGRESS =================

  progressTrack: {
    width: '100%',
    height: 8,

    borderRadius: 10,

    backgroundColor: '#FFF1DB',

    marginTop: 16,

    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',

    backgroundColor: '#004D35',

    borderRadius: 10,
  },


  // ================= DELIVERY =================

  deliveryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap:10,
    marginTop: 12,
  },

 

  deliveryText: {
    fontSize: 12,

    color: '#797570',

    fontWeight: '400',
  },

});