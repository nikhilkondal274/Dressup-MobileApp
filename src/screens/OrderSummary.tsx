import { ScrollView, StyleSheet, Text, View } from 'react-native'
import OrderSumHeader from '../components/OrderSumHeader';
import React from 'react'
import { useNavigation } from '@react-navigation/native';
import DeliveryAddressCard from '../components/DeliveryAddressCard';
import OrderProductCard from '../components/OrderProductCard';
import PriceDetails from '../components/PriceDetails';
import OrderTermsNotice from '../components/OrderTermsNotice';
import OrderBottomAction from '../components/OrderBottomAction';





const OrderSummary = () => {

const navigation = useNavigation();


  return (
    <View style = {styles.container}>

      <OrderSumHeader navigation={navigation} currentStep={2}/>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >

      
      <DeliveryAddressCard
        name="Nikhil"
        type="Home"
        address="House No. 1001, Near xxxx Communication, Ambedkar Awas Yojna, Sector 55, Near Govt Model School."
        city="Chandigarh"
        pincode="160055"
        phone="+91-7346963450"
        onChangePress={() => { }} />  

        <OrderProductCard
  image={require('../assets/Images/RedLehnnga.png')}
  name="Noor Bridal Lehnga"
  category="Bridal"
  productCode="AUR-BR-001"
  rating="4.8"
  discount="33%"
  oldPrice="₹1,95,000"
  price="₹1,85,000"
/>

<PriceDetails
  mrp="₹1,95,000"
  fees="₹25"
  discount="₹10000"
  totalAmount="₹1,85,000"
/>

<OrderTermsNotice
  companyName="DRESSIDE"
/> 


    </ScrollView>

    <OrderBottomAction
    oldPrice="₹1,95,000"
    price="₹1,85,000"
    onContinue={() => {
      navigation.navigate('PaymentScreen');
    }}
  />

    </View>
  )
}

export default OrderSummary



const styles = StyleSheet.create({


    container:{
      flex: 1, 
    backgroundColor: '#FFFFFF',
    },



    scrollView: {
    flex: 1,
  },



  scrollContent: {
    paddingBottom: 24,
  },


})