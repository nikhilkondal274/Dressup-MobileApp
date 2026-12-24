import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import FamilyProfileHeader from '../components/FamilyProfileHeader';
import FamilyProfileCard from '../components/FamilyProfileCard';
import { useNavigation } from '@react-navigation/native';



const FamilyScreen = () => {

  const navigation = useNavigation();


  return (
    <View>
      <FamilyProfileHeader onAddPress={() => navigation.navigate('AddFamilyMemberScreen')} />
        
        <ScrollView contentContainerStyle={{  paddingBottom: 240,}} showsVerticalScrollIndicator={false}>
        <FamilyProfileCard />
        </ScrollView>
    </View>
  )
}


export default FamilyScreen

const styles = StyleSheet.create({

})