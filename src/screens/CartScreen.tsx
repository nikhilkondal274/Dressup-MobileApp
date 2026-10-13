import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CartHeader from '../components/CartHeader';
import CartProductCard, { CartItem } from '../components/CartProductCard';
import Truckk from '../assets/Icons/Truckk.svg';
import DiscountTicket from '../assets/Icons/DiscountTicket.svg';
import RightArroww from '../assets/Icons/RightArroww.svg';
import CartPriceDetails from '../components/CartPriceDetails';
import CartCheckoutButton from '../components/CartCheckoutButton';

const CartScreen: React.FC = () => {
  const navigation = useNavigation<any>();

  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: '1',
      name: 'Noor Bridal Lehnga',
      description: 'Emerald · Custom stitched',
      size: 'Measurements: Priya',
      price: 185000,
      quantity: 1,
      image: require('../assets/Images/RedLehnnga.png'),
    },
    {
      id: '2',
      name: 'Zari Silk Dupatta',
      description: 'Champagne gold · 2.5 m',
      size: 'One size',
      price: 12000,
      quantity: 1,
      image: require('../assets/Images/Product2.png'),
    },
    {
      id: '3',
      name: 'Pearl Potli Bag',
      description: 'Ivory · Hand embellished',
      size: 'One size',
      price: 7000,
      quantity: 1,
      image: require('../assets/Images/Product3.png'),
    },
  ]);

  const increaseQuantity = (id: string) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id: string) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(1, item.quantity - 1),
            }
          : item
      )
    );
  };

  const removeProduct = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const itemCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.cartHeader}>
        <CartHeader
          navigation={navigation}
          itemCount={itemCount}
          totalPrice={totalPrice}
        />
      </View>

      <FlatList
        data={cartItems}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <CartProductCard
            product={item}
            onIncrease={() => increaseQuantity(item.id)}
            onDecrease={() => decreaseQuantity(item.id)}
            onRemove={() => removeProduct(item.id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              Your cart is empty
            </Text>
          </View>
        }
        ListFooterComponent={
          cartItems.length > 0 ? (
            <View>
              {/* DELIVERY BADGE */}
              <View style={styles.deliveryBadge}>
                <Truckk width={20} height={20} />
                <Text style={styles.deliveryText}>
                  Made for you. Estimated delivery in 12–14 days, with complimentary shipping.
                </Text>
              </View>

              {/* PROMOTIONAL CODE */}
              <TouchableOpacity style={styles.promoContainer} activeOpacity={0.7}>
                <View style={styles.promoLeftSection}>
                  <DiscountTicket width={20} height={20} />
                  <Text style={styles.promoTitle}>
                    Have a promotional code?
                  </Text>
                </View>
                <RightArroww width={20} height={20} />
              </TouchableOpacity>

              <CartPriceDetails
                itemCount={itemCount}
                subtotal={totalPrice}
                shipping={0}
              />
            </View>
          ) : undefined
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />

      <CartCheckoutButton
        disabled={cartItems.length === 0}
        onPress={() => {
          navigation.navigate('OrderSummary', {
            cartItems,
            totalPrice,
            quantity: itemCount,
          });
        }}
      />
    </SafeAreaView>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  cartHeader: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 30,
    flexGrow: 1,
  },
  deliveryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    marginTop: 12,
    backgroundColor: '#EAF0EC',
    borderRadius: 10,
  },
  deliveryText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 20,
    color: '#073B24',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  emptyText: {
    fontSize: 17,
    color: '#77736E',
  },
  promoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E6E1DB',
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 14,
    marginTop: 16,
  },
  promoLeftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    flex: 1,
  },
  promoTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1A1A1A',
  },
});
