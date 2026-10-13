import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import Heart from '../assets/Icons/Heart.svg';
import Catalog from '../assets/Icons/Catalog.svg';


interface ProductBottomActionProps {
  price?: string;
  onAddToBag?: () => void;
  onWishlistPress?: () => void;
}

const ProductBottomAction: React.FC<ProductBottomActionProps> = ({
  price = '₹1,85,000',
  onAddToBag,
  onWishlistPress,
}) => {

  const [isFavorite, setIsFavorite] = useState(false);


  const handleWishlist = () => {
    setIsFavorite(!isFavorite);
    onWishlistPress?.();
  };


  return (
    <View style={styles.container}>

      {/* WISHLIST */}
      <TouchableOpacity
        activeOpacity={0.7}
        style={[
          styles.wishlistButton,
          isFavorite && styles.activeWishlistButton,
        ]}
        onPress={handleWishlist}
      >
        <Heart
          width={30}
          height={30}
          
        />
      </TouchableOpacity>


      {/* ADD TO BAG */}
      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.addToBagButton}
        onPress={onAddToBag}
      >

        <Catalog
          width={22}
          height={22}
          color ="#FFFFFF"
        />

        <Text style={styles.addToBagText}>
          ADD TO BAG - {price}
        </Text>

      </TouchableOpacity>

    </View>
  );
};


export default ProductBottomAction;


const styles = StyleSheet.create({

  container: {
    width: '100%',

    flexDirection: 'row',
    alignItems: 'center',

    gap: 14,

    paddingHorizontal: 20,
    paddingVertical: 18,

    backgroundColor: '#FFFFFF',

    borderTopWidth: 1,
    borderTopColor: '#EEEAE5',
  },


  /* WISHLIST */

  wishlistButton: {
    width: 50,
    height: 50,

    borderRadius: 9,

    borderWidth: 1,
    borderColor: '#c7c9ca',

    justifyContent: 'center',
    alignItems: 'center',

    backgroundColor: '#FFFFFF',
  },

  activeWishlistButton: {
    backgroundColor: '#faf8f5',
  },


  /* ADD TO BAG */

  addToBagButton: {
    flex: 1,
    height: 50,

    borderRadius: 9,

    backgroundColor: '#084B3A',

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    gap: 12,
  },


  addToBagText: {
    fontSize: 15,
    fontWeight: '500',

    color: '#FFFFFF',

    letterSpacing: 0.2,
  },

});