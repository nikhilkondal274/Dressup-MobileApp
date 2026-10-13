import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import OrderSumHeader from '../components/OrderSumHeader';
import { useNavigation } from '@react-navigation/native';
import PriceDetails from '../components/PriceDetails';
import CashbackOffer from '../components/CashbackOffer'
import PNB from '../assets/Icons/PNB.svg';
import AXIS from '../assets/Icons/AXIS.svg';
import UPIPaymentCard from '../components/UPIPaymentCard'
import CardPayment from '../components/CardPayment'
import CashOnDelivery from '../components/CashOnDelivery';
import OrderTermsNotice from '../components/OrderTermsNotice';








const PaymentScreen = () => {

const navigation = useNavigation();






  return (
    <View style={{backgroundColor:"#fff", flex: 1,}} >
      <OrderSumHeader navigation={navigation} currentStep={3}/>

      <ScrollView style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false} >


      <PriceDetails showHeading={false} backgroundColor="#F4F7FD" collapsible={true} defaultExpanded={false} />  
      <CashbackOffer leftIcon={<PNB width={32} height={32} />} rightIcon={<AXIS width={32} height={32} />} />     
      <UPIPaymentCard amount="₹1,85,000"/>   
      <CardPayment amount="₹1,85,000" /> 
      <CashOnDelivery  fee="₹250" onPlaceOrder={() => navigation.navigate('OrderSuccessScreen')}/> 
      <OrderTermsNotice/>
      

      </ScrollView>

    </View>
  )
}

export default PaymentScreen

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
});