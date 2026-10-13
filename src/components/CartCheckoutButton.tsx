import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import WhiteRightArrow from '../assets/Icons/WhiteRightArrow.svg';

export interface CartCheckoutButtonProps {
  onPress?: () => void;
  disabled?: boolean;
}

const CartCheckoutButton: React.FC<CartCheckoutButtonProps> = ({
  onPress,
  disabled = false,
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.button,
          disabled && styles.disabledButton,
        ]}
        activeOpacity={0.85}
        onPress={onPress}
        disabled={disabled}
      >
        <WhiteRightArrow width={20} height={20} />
        <Text style={styles.buttonText}>
          Proceed to checkout
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default CartCheckoutButton;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0EDE8',
  },
  button: {
    width: '100%',
    height: 54,
    backgroundColor: '#103D30',
    borderRadius: 13,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  disabledButton: {
    opacity: 0.5,
  },
});
