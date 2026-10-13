import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ImageSourcePropType,
} from 'react-native';

export interface CartItem {
  id: string;
  name: string;
  description: string;
  size: string;
  price: number;
  quantity: number;
  image: ImageSourcePropType;
}

export interface CartProductCardProps {
  product: CartItem;
  onIncrease?: () => void;
  onDecrease?: () => void;
  onRemove?: () => void;
}

const CartProductCard: React.FC<CartProductCardProps> = ({
  product,
  onIncrease,
  onDecrease,
  onRemove,
}) => {
  const formatPrice = (value: number) => `₹${value.toLocaleString('en-IN')}`;

  return (
    <View style={styles.card}>
      {/* PRODUCT IMAGE */}
      <Image
        source={product.image}
        style={styles.productImage}
        resizeMode="cover"
      />

      {/* PRODUCT DETAILS */}
      <View style={styles.details}>
        <Text
          style={styles.productName}
          numberOfLines={2}
        >
          {product.name}
        </Text>

        <Text style={styles.description}>
          {product.description}
        </Text>

        <Text style={styles.size}>
          {product.size}
        </Text>

        <Text style={styles.price}>
          {formatPrice(product.price * product.quantity)}
        </Text>

        {/* QUANTITY + REMOVE */}
        <View style={styles.bottomRow}>
          <View style={styles.quantityContainer}>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={onDecrease}
              activeOpacity={0.7}
            >
              <Text style={styles.minus}>−</Text>
            </TouchableOpacity>

            <Text style={styles.quantityText}>
              {product.quantity}
            </Text>

            <TouchableOpacity
              style={styles.quantityButton}
              onPress={onIncrease}
              activeOpacity={0.7}
            >
              <Text style={styles.plus}>+</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity onPress={onRemove} activeOpacity={0.7}>
            <Text style={styles.removeText}>
              Remove
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default CartProductCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8C992',
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    gap: 16,
  },
  productImage: {
    width: 92,
    height: 126,
    borderRadius: 6,
  },
  details: {
    flex: 1,
    justifyContent: 'space-between',
    minWidth: 0,
  },
  productName: {
    fontSize: 18,
    fontFamily: 'serif',
    color: '#25211F',
    marginBottom: 4,
  },
  description: {
    fontSize: 12,
    color: '#77736E',
    lineHeight: 21,
  },
  size: {
    fontSize: 12,
    color: '#77736E',
    marginBottom: 8,
  },
  price: {
    fontSize: 14,
    fontWeight: '700',
    color: '#25211F',
    marginBottom: 8,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E6E0D8',
    borderRadius: 7,
    height: 28,
  },
  quantityButton: {
    width: 24,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityText: {
    fontSize: 15,
    minWidth: 22,
    textAlign: 'center',
    color: '#25211F',
  },
  minus: {
    fontSize: 16,
    color: '#77736E',
  },
  plus: {
    fontSize: 20,
    color: '#004D35',
    fontWeight: '600',
  },
  removeText: {
    fontSize: 12,
    color: '#e22301',
    textDecorationLine: 'underline',
  },
});
