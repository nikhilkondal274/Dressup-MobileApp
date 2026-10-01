import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import TruckIcon from '../assets/Icons/TruckIcon.svg';  

const OrderStatusBanner = ({
  title = 'Your order is on the way!',
  description = "You’ll receive updates on your registered mobile number and email.",
}) => {
  return (
    <View style={styles.container}>

      {/* ICON */}
      <View style={styles.iconCircle}>

        
        
        <TruckIcon
          width={24}
          height={24}
        />
       

      </View>


      {/* CONTENT */}
      <View style={styles.content}>

        <Text style={styles.title}>
          {title}
        </Text>

        <Text style={styles.description}>
          {description}
        </Text>

      </View>

    </View>
  );
};

export default OrderStatusBanner;


const styles = StyleSheet.create({

  container: {
    marginHorizontal: 20,
    marginVertical: 16,

    paddingHorizontal: 18,
    paddingVertical: 12,

    backgroundColor: '#F0FFF3',

    borderRadius: 12,

    flexDirection: 'row',
    alignItems: 'center',
  },


  /* ICON */

  iconCircle: {
    width: 44,
    height: 44,

    borderRadius: 48,

    backgroundColor: '#B8F0C5',

    justifyContent: 'center',
    alignItems: 'center',

    marginRight: 12,
  },


  /* TEMP TRUCK ICON */

 
  truckBody: {
    position: 'absolute',

    left: 2,
    top: 3,

    width: 34,
    height: 24,

    borderWidth: 3,
    borderColor: '#009B32',
  },

  truckBackWheel: {
    position: 'absolute',

    left: 8,
    bottom: -2,

    width: 12,
    height: 12,

    borderRadius: 6,

    backgroundColor: '#B8F0C5',

    borderWidth: 3,
    borderColor: '#009B32',
  },

  

  /* CONTENT */

  content: {
    flex: 1,
  },

  title: {
    fontSize: 14,
    fontWeight: '700',
    color: '#414141',

    marginBottom: 2,
  },

  description: {
    fontSize: 11,
    lineHeight:18,
    color: '#009B32',
  },

});