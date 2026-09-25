import { StyleSheet, Text, View } from 'react-native'
import OrderSumHeader from '../components/OrderSumHeader';
import React from 'react'

const OrderSummary = () => {
  return (
    <View>
      <OrderSumHeader navigation={navigation} currentStep={2}/>
    </View>
  )
}

export default OrderSummary

const styles = StyleSheet.create({})