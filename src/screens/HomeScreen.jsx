import { StyleSheet, ScrollView, StatusBar } from 'react-native'
import React from 'react'
import Homeheader from '../components/Homeheader'
import AiMeasureBanner from '../components/AiMeasureBanner';
import DailyDrops from '../components/DailyDrops';
import CoupleTwinning from '../components/CoupleTwinning';
import DailyDropsGrid from '../components/DailyDropsGrid';
import { SafeAreaView } from 'react-native-safe-area-context';
import BottomNavbar from '../components/BottomNavbar';



const dailyProducts = [
  {
    id: 1,
    name: 'Mehtab Indo-Western Dress',
    price: '₹68,000',
    image: require('../assets/Images/Product1.png'),
    aiFit: true,
  },
  {
    id: 2,
    name: 'Mehtab Indo-Western Dress',
    price: '₹68,000',
    image: require('../assets/Images/Product1.png'),
    aiFit: true,
  },
  {
    id: 3,
    name: 'Mehtab Indo-Western Dress',
    price: '₹68,000',
    image: require('../assets/Images/Product1.png'),
    aiFit: true,
  },
];  

const gridProducts = [
  {
    id: 1,
    name: 'Mehtab Indo-Western Set',
    price: '₹68,000',
    image: require('../assets/Images/Product1.png'),
  },
  {
    id: 2,
    name: 'Shahenshah Sherwani',
    price: '₹1,45,000',
    image: require('../assets/Images/Product1.png'),
  },
  {
    id: 3,
    name: 'Noor Bridal Lehenga',
    price: '₹1,85,000',
    image: require('../assets/Images/Product1.png'),
  },
  {
    id: 4,
    name: 'Gulshan Anarkali Gown',
    price: '₹92,000',
    image: require('../assets/Images/Product1.png'),
  },
  {
    id: 5,
    name: 'Noor Bridal Lehenga',
    price: '₹1,85,000',
    image: require('../assets/Images/Product1.png'),
  },
  {
    id: 6,
    name: 'Gulshan Anarkali Gown',
    price: '₹92,000',
    image: require('../assets/Images/Product1.png'),
  },
];


const HomeScreen = ({navigation}) => {


  return (

    <SafeAreaView
      style={styles.container}
      edges={['top']}
    >
    <ScrollView showsVerticalScrollIndicator={false}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFDF9"
        translucent={false}
      />

  <Homeheader
    name="Niku"
    onNotificationPress={() =>
      navigation.navigate('Notifications')
    }
    onProfilePress={() =>
      navigation.navigate('Profile')
    } />

  <AiMeasureBanner />

  <DailyDrops products={dailyProducts} />

  <CoupleTwinning image={require('../assets/Images/CoupleImg.png')}
onPress={() => navigation.navigate('CoupleCollection')}/>

  <DailyDropsGrid
    products={gridProducts} />

</ScrollView>

<BottomNavbar

    activeTab="Explore"

    onExplorePress={() =>
      navigation.navigate('Home')
    }

    onCatalogPress={() =>
      navigation.navigate('Catalog')
    }

    onScanPress={() =>
      navigation.navigate('AIMeasurement')
    }

    onFamilyPress={() =>
      navigation.navigate('Family')
    }

    onAccountPress={() =>
      navigation.navigate('Profile')
    }

  />

</SafeAreaView>
  )


}

export default HomeScreen



const styles = StyleSheet.create({

container: {
    flex: 1,
    backgroundColor: '#FFFDF9',
  },

})