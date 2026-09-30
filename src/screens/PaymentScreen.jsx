import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import OrderSumHeader from '../components/OrderSumHeader';
import { useNavigation } from '@react-navigation/native';
import PriceDetails from '../components/PriceDetails';







const PaymentScreen = () => {

const navigation = useNavigation();






  return (
    <View style={{backgroundColor:"#fff"}} >
      <OrderSumHeader navigation={navigation} currentStep={3}/>
      <PriceDetails showHeading={false} backgroundColor="#F4F7FD" collapsible={true} defaultExpanded={false} />            
    </View>
  )
}

export default PaymentScreen

const styles = StyleSheet.create({})