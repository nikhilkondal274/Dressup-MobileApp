import React from 'react';
import {
  View,
  StyleSheet,
} from 'react-native';

import FamilyProfileCard from '../components/FamilyProfileCard';







const FamilyProfiles = () => {

  const familyMembers = [
    {
      id: '1',
      name: 'Priya',
      relation: 'ME',
      initial: 'P',

      profileColor: '#004D35',
      badgeColor: '#DDE4E1',
      accentColor: '#DCE8E2',
    },

    {
      id: '2',
      name: 'Ananya',
      relation: 'SPOUSE',
      initial: 'A',

      profileColor: '#B97929',
      badgeColor: '#F8E6D5',
      accentColor: '#FCE8D5',
    },

    {
      id: '3',
      name: 'Rajesh',
      relation: 'FATHER',
      initial: 'R',

      profileColor: '#292929',
      badgeColor: '#E5E2E0',
      accentColor: '#EEEAE8',
    },

    {
      id: '4',
      name: 'Priya',
      relation: 'KID',
      initial: 'P',

      profileColor: '#A6132D',
      badgeColor: '#F7BEC6',
      accentColor: '#FBE0E2',
    },
  ];


  return (
    <View style={styles.container}>

      {familyMembers.map(item => (

        <FamilyProfileCard
          key={item.id}

          name={item.name}
          relation={item.relation}
          initial={item.initial}

          size="36cm - 29cm"
          lastScanned="Scanned Sep 2026"

          profileColor={item.profileColor}
          badgeColor={item.badgeColor}
          accentColor={item.accentColor}

          onPress={() => {}}
        />

      ))}

    </View>
  );
};

export default FamilyProfiles;


const styles = StyleSheet.create({

  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',

    justifyContent: 'space-between',

    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 30,

    rowGap: 20,

    backgroundColor: '#FAF9F5',
  },

});