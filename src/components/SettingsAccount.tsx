import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import PersonalIcon from '../assets/Icons/PersonalIcon.svg';
import LocatedAddress from '../assets/Icons/LocatedAddress.svg';
import PaymentMethod from '../assets/Icons/PaymentMethod.svg';
import LeftArrow from '../assets/Icons/LeftArrow.svg';

export interface SettingsAccountProps {
  onPersonalPress?: () => void;
  onAddressPress?: () => void;
  onPaymentPress?: () => void;
}

const SettingsAccount: React.FC<SettingsAccountProps> = ({
  onPersonalPress,
  onAddressPress,
  onPaymentPress,
}) => {
  const accountOptions = [
    {
      id: 1,
      title: 'Personal information',
      subtitle: 'Name, email & phone',
      onPress: onPersonalPress,
    },
    {
      id: 2,
      title: 'Saved addresses',
      rightText: 'Home',
      onPress: onAddressPress,
    },
    {
      id: 3,
      title: 'Payment methods',
      subtitle: 'Manage your saved payments',
      onPress: onPaymentPress,
    },
  ];

  return (
    <View style={styles.container}>
      {/* HEADING */}
      <Text style={styles.heading}>
        Account
      </Text>

      {/* ACCOUNT CARD */}
      <View style={styles.card}>
        {accountOptions.map((item, index) => (
          <React.Fragment key={item.id}>
            <TouchableOpacity
              style={styles.optionRow}
              activeOpacity={0.7}
              onPress={item.onPress}
            >
              {/* LEFT ICON */}
              {item.id === 1 && <PersonalIcon width={20} height={20} />}
              {item.id === 2 && <LocatedAddress width={24} height={24} />}
              {item.id === 3 && <PaymentMethod width={20} height={20} />}

              {/* CONTENT */}
              <View style={styles.content}>
                <Text style={styles.title}>
                  {item.title}
                </Text>

                {item.subtitle && (
                  <Text style={styles.subtitle}>
                    {item.subtitle}
                  </Text>
                )}
              </View>

              {/* RIGHT TEXT */}
              {item.rightText && (
                <Text style={styles.rightText}>
                  {item.rightText}
                </Text>
              )}

              {/* ARROW */}
              <LeftArrow width={16} height={16} />
            </TouchableOpacity>

            {/* DIVIDER */}
            {index !== accountOptions.length - 1 && (
              <View style={styles.divider} />
            )}
          </React.Fragment>
        ))}
      </View>
    </View>
  );
};

export default SettingsAccount;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginTop: 32,
  },
  heading: {
    fontSize: 24,
    fontFamily: 'serif',
    color: '#24211E',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F0BE7D',
    borderRadius: 18,
    paddingHorizontal: 15,
    paddingVertical: 5,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 70,
    paddingVertical: 15,
  },
  content: {
    flex: 1,
    marginLeft: 18,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#24211E',
  },
  subtitle: {
    fontSize: 13,
    color: '#77736D',
    marginTop: 7,
  },
  rightText: {
    fontSize: 14,
    color: '#77736D',
    marginRight: 12,
  },
  divider: {
    height: 1,
    backgroundColor: '#E9E5DF',
  },
});
