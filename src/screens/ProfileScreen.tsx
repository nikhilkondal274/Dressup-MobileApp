import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

import ProfileAccountCard from '../components/ProfileAccountCard';
import ActiveOrders from '../components/ActiveOrders';
import ProfileMenu from '../components/ProfileMenu';
import AlterationRequests from '../components/AlterationRequests';





const ProfileScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        <Text style={styles.heading}>
          Account
        </Text>

        <ProfileAccountCard
          name="Priya Sharma"
          email="priya.sharma@gmail.com"
          initial="P"
          onSharePress={() => {}}
        />

      <ActiveOrders />

      <ProfileMenu navigation={navigation} />
      <AlterationRequests />

      </ScrollView>

    </View>
  );
};

export default ProfileScreen;


const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FAF9F5',
    marginTop:24,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 120,
  },

  heading: {
    fontFamily: 'serif',

    fontSize: 24,
    fontWeight: '400',

    color: '#181815',

    marginBottom: 18,
  },

});