import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ShopHeader from '../components/ShopHeader'
import CategoryFilter from '../components/CategoryFilter'
import DailyDropsGrid from '../components/DailyDropsGrid'
import Product1 from '../assets/Images/Product1.png';






const CatalogScreen = () => {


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
      image: Product1,
    },
    {
      id: '3',
      name: 'Luxury Kashmiri Suit',
      price: '₹8,499',
      image: Product1,
    },
    {
      id: '4',
      name: 'Indo Western Set',
      price: '₹7,999',
      image: Product1,
    },
  ];




  return (
    <View style={styles.container}>

      <ShopHeader />
      <CategoryFilter />
      <DailyDropsGrid products={products}/>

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