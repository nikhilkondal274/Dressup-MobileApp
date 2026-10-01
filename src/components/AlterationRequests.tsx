import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';





const AlterationRequests = ({
  title = 'Sleeve adjustment for Order',
  orderId = '#AURA-260905',
  status = 'IN PROGRESS',
  description = 'Master tailor has confirmed. Expected Completion 3 days',
}) => {



  return (
    <View style={styles.container}>

      {/* Heading */}
      <Text style={styles.heading}>
        Alteration Requests
      </Text>


      {/* Request Card */}
      <View style={styles.card}>

        {/* Top */}
        <View style={styles.topRow}>

          <View style={styles.titleContainer}>

            <Text style={styles.title}>
              {title}
            </Text>

            <Text style={styles.orderId}>
              {orderId}
            </Text>

          </View>


          {/* Status */}
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>
              {status}
            </Text>
          </View>

        </View>


        {/* Description */}
        <Text style={styles.description}>
          {description}
        </Text>

      </View>

    </View>
  );
};

export default AlterationRequests;


const styles = StyleSheet.create({

  container: {
    width: '100%',
    marginTop: 20,
  },


  // =========================
  // HEADING
  // =========================

  heading: {
    fontFamily: 'serif',
    fontSize: 24,
    fontWeight: '400',
    color: '#191815',
    marginBottom: 20,
  },


  // =========================
  // CARD
  // =========================

  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8B75E',
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 18,
  },


  // =========================
  // TOP ROW
  // =========================

  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },


  titleContainer: {
    flex: 1,
    paddingRight: 12,
  },


  // =========================
  // TITLE
  // =========================

  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#22211F',
  },

  orderId: {
    fontSize: 14,
    fontWeight: '700',
    color: '#22211F',
    marginTop: 2,
  },


  // =========================
  // STATUS
  // =========================

  statusBadge: {
    minWidth: 94,
    height: 32,
    borderRadius: 25,
    backgroundColor: '#F4E8D5',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },


  statusText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#C27A08',
    letterSpacing: 0.5,
  },


  // =========================
  // DESCRIPTION
  // =========================

  description: {
    fontSize: 11.5,
    lineHeight: 23,
    fontWeight: '400',
    color: '#77736F',
    marginTop: 6,
  },

});