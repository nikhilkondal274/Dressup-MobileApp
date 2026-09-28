import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

const DeliveryAddressCard = ({
  name = 'Priya',
  type = 'Home',
  address = 'House No. 1001, Near xxxx Communication, Ambedkar Awas Yojna, Sector 55, Near Govt Model School.',
  city = 'Chandigarh',
  pincode = '160055',
  phone = '+91-7346963450',
  onChangePress,
}) => {
  return (
    <View style={styles.container}>

      {/* TOP ROW */}
      <View style={styles.topRow}>

        <Text style={styles.deliverText}>
          Deliver to:
        </Text>

        <TouchableOpacity
          style={styles.changeButton}
          activeOpacity={0.7}
          onPress={onChangePress}
        >
          <Text style={styles.changeText}>
            Change
          </Text>
        </TouchableOpacity>

      </View>


      {/* NAME + ADDRESS TYPE */}
      <View style={styles.nameRow}>

        <Text style={styles.name}>
          {name}
        </Text>

        <View style={styles.typeBadge}>
          <Text style={styles.typeText}>
            {type}
          </Text>
        </View>

      </View>


      {/* ADDRESS */}
      <Text style={styles.address}>
        {address}
      </Text>


      {/* CITY + PINCODE */}
      <Text style={styles.city}>
        {city} {pincode}
      </Text>


      {/* PHONE */}
      <Text style={styles.phone}>
        {phone}
      </Text>

    </View>
  );
};

export default DeliveryAddressCard;


const styles = StyleSheet.create({

  container: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 26,
    paddingTop: 6,
    paddingBottom: 26,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E5E0',
  },


  // =========================
  // TOP
  // =========================

  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  deliverText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#C58119',
  },


  // =========================
  // CHANGE BUTTON
  // =========================

  changeButton: {
    minWidth: 58,
    height: 34,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#D8D8D8',
    borderRadius: 7,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginTop:20,
  },

  changeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0647D7',
  },


  // =========================
  // NAME
  // =========================

  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop:-14,
  },

  name: {
    fontSize: 24,
    fontFamily: 'serif',
    color: '#111111',
  },


  // =========================
  // HOME BADGE
  // =========================

  typeBadge: {
    marginLeft: 10,

    paddingHorizontal: 12,
    height: 30,
    borderRadius: 7,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F4F4F4',
  },

  typeText: {
    fontSize: 13,
    color: '#969696',
  },


  // =========================
  // ADDRESS
  // =========================

  address: {
    marginTop: 14,
    fontSize: 13,
    lineHeight: 20,
    color: '#77736E',
  },


  // =========================
  // CITY
  // =========================

  city: {
    marginTop: 6,
    fontSize: 14,
    fontWeight:"800",
    color: '#77736E',
  },


  // =========================
  // PHONE
  // =========================

  phone: {
    marginTop: 4,
    fontSize: 14,
    fontWeight:"800",
    color: '#77736E',
  },

});