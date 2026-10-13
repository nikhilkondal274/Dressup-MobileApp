import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ShopHeader from '../components/ShopHeader'
import CategoryFilter from '../components/CategoryFilter'
import DailyDropsGrid from '../components/DailyDropsGrid'
import Product1 from '../assets/Images/Product1.png';
import RedLehnnga from '../assets/Images/RedLehnnga.png';
import Product3 from '../assets/Images/Product3.png';






const CatalogScreen = ({ navigation }: any) => {


   const products = [
    {
      id: '1',
      name: 'Emerald Anarkali Suit',
      price: '₹6,999',
      image: Product1,
    },
    {
      id: '2',
      name: 'Royal Bridal Lehenga',
      price: '₹12,999',
      image: RedLehnnga,
    },
    {
      id: '3',
      name: 'Luxury Kashmiri Suit',
      price: '₹8,499',
      image: Product3,
    },
    {
      id: '4',
      name: 'Indo Western Set',
      price: '₹7,999',
      image: Product1,
    },
    {
      id: '5',
      name: 'Luxury Kashmiri Suit',
      price: '₹8,499',
      image: RedLehnnga,
    },
    {
      id: '6',
      name: 'Indo Western Set',
      price: '₹7,999',
      image: Product3,
    },
  ];




  return (
    <View style={styles.container}>

      <ShopHeader />
      <CategoryFilter />
      <ScrollView>
      <DailyDropsGrid products={products}
       onProductPress={(item: any) => navigation.navigate('ProductDetailsScreen', { product: item }) }/>
      </ScrollView>
    </View>
  )
}

export default CatalogScreen

const styles = StyleSheet.create({


  container: {
    flex: 1,
    backgroundColor: '#FFFDF9',
  },


})