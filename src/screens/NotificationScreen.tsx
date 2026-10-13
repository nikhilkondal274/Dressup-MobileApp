import React from 'react';
import {
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import NotificationHeader from '../components/NotificationHeader';
import NotificationCard from '../components/NotificationCard';

import GiftICON from '../assets/Icons/GiftICON.svg';
import ShopICON from '../assets/Icons/ShopICON.svg';
import TruckkIcon from '../assets/Icons/TruckkIcon.svg';

const NotificationScreen: React.FC = () => {
  const todayNotifications = [
    {
      id: 'today-1',
      title: 'Welcome to Our Family! ✨',
      message:
        'Welcome to our family, Priya! Explore our exquisite collection and enjoy 15% off your first order with code: WELCOME15.',
      time: 'Just now',
      unread: true,
      icon: <GiftICON width={24} height={24} />,
    },
    {
      id: 'today-2',
      title: 'Order Booked! 🎉',
      message:
        'Success! Your order for the "Mehtab Indo-Western Set" has been placed. We are preparing it with care. Order ID: #90482.',
      time: '1 hour ago',
      unread: false,
      icon: <ShopICON width={24} height={24} />,
    },
    {
      id: 'today-3',
      title: 'Out for Delivery 🚚',
      message:
        'Your package containing the "Gulshan Anarkali Gown" is out for delivery with our partner and will reach you today.',
      time: '4 hours ago',
      unread: false,
      icon: <TruckkIcon width={24} height={24} />,
    },
  ];

  const yesterdayNotifications = [
    {
      id: 'yesterday-1',
      title: 'Measurements Updated 📐',
      message:
        'Your bespoke profile measurements have been updated and confirmed by our atelier.',
      time: 'Yesterday at 4:30 PM',
      unread: false,
      icon: <ShopICON width={24} height={24} />,
    },
    {
      id: 'yesterday-2',
      title: 'Festive Season Drop ✨',
      message:
        'Our royal heritage collection is now live. Explore hand-embroidered silks tailored for you.',
      time: 'Yesterday at 11:15 AM',
      unread: false,
      icon: <GiftICON width={24} height={24} />,
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <NotificationHeader />

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>
          Today
        </Text>

        {todayNotifications.map(item => (
          <NotificationCard
            key={item.id}
            icon={item.icon}
            title={item.title}
            message={item.message}
            time={item.time}
            unread={item.unread}
          />
        ))}

        <Text style={styles.heading}>
          Yesterday
        </Text>

        {yesterdayNotifications.map(item => (
          <NotificationCard
            key={item.id}
            icon={item.icon}
            title={item.title}
            message={item.message}
            time={item.time}
            unread={item.unread}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default NotificationScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F5ED',
  },
  container: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 30,
  },
  heading: {
    fontSize: 20,
    fontWeight: '600',
    color: '#252525',
    marginBottom: 18,
  },
});
