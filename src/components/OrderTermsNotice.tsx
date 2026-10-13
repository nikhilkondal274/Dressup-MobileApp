import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Linking,
} from 'react-native';

interface OrderTermsNoticeProps {
  companyName?: string;
  termsUrl?: string;
  privacyUrl?: string;
}

const OrderTermsNotice: React.FC<OrderTermsNoticeProps> = ({
  companyName = 'DRESSIDE',
  termsUrl = 'https://dresside.com/terms',
  privacyUrl = 'https://dresside.com/privacy',
}) => {

  const openTerms = () => {
    if (termsUrl) {
      Linking.openURL(termsUrl);
    }
  };

  const openPrivacy = () => {
    if (privacyUrl) {
      Linking.openURL(privacyUrl);
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.text}>
        By continuing with the order, you confirm that you are above 18 year
        of age, and you agree to the{' '}

        <Text style={styles.companyName}>
          {companyName}
        </Text>

        {' '}

        <Text
          style={styles.link}
          onPress={openTerms}
        >
          Terms of Use
        </Text>

        {' '}and{' '}

        <Text
          style={styles.link}
          onPress={openPrivacy}
        >
          Privacy Policy
        </Text>
      </Text>

    </View>
  );
};

export default OrderTermsNotice;


const styles = StyleSheet.create({

  container: {
    marginTop: 20,
    marginBottom:-10,
    paddingHorizontal: 28,
    paddingVertical: 18,

    backgroundColor: '#F7F7F7',
  },

  text: {
    fontSize: 12,
    lineHeight: 20,

    color: '#77736E',
  },

  companyName: {
    fontWeight: '700',

    color: '#66625D',
  },

  link: {
    color: '#064BE5',
  },

});