import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import LanguageIcon from '../assets/Icons/LanguageIcon.svg';
import CurrencyIcon from '../assets/Icons/CurrencyIcon.svg';
import MeasurementIcon from '../assets/Icons/MeasurementIcon.svg';
import RightArroww from '../assets/Icons/RightArroww.svg';

export interface SettingsPreferencesProps {
  language?: string;
  currency?: string;
  measurementUnit?: string;
  onLanguagePress?: () => void;
  onCurrencyPress?: () => void;
  onMeasurementPress?: () => void;
}

const SettingsPreferences: React.FC<SettingsPreferencesProps> = ({
  language = 'English',
  currency = 'INR · ₹',
  measurementUnit = 'cm',
  onLanguagePress,
  onCurrencyPress,
  onMeasurementPress,
}) => {
  const preferenceOptions = [
    {
      id: 1,
      title: 'Language',
      value: language,
      onPress: onLanguagePress,
    },
    {
      id: 2,
      title: 'Currency',
      value: currency,
      onPress: onCurrencyPress,
    },
    {
      id: 3,
      title: 'Measurement units',
      value: measurementUnit,
      onPress: onMeasurementPress,
    },
  ];

  return (
    <View style={styles.container}>
      {/* HEADING */}
      <Text style={styles.heading}>
        Preferences
      </Text>

      {/* PREFERENCES CARD */}
      <View style={styles.card}>
        {preferenceOptions.map((item, index) => (
          <React.Fragment key={item.id}>
            <TouchableOpacity
              style={styles.optionRow}
              activeOpacity={0.7}
              onPress={item.onPress}
            >
              {/* LEFT SVG ICON */}
              <View style={styles.iconContainer}>
                {item.id === 1 && (
                  <LanguageIcon width={20} height={20} />
                )}

                {item.id === 2 && (
                  <CurrencyIcon width={20} height={20} />
                )}

                {item.id === 3 && (
                  <MeasurementIcon width={20} height={20} />
                )}
              </View>

              {/* TITLE */}
              <Text style={styles.title}>
                {item.title}
              </Text>

              {/* SELECTED VALUE */}
              <Text style={styles.value}>
                {item.value}
              </Text>

              {/* RIGHT ARROW */}
              <RightArroww width={18} height={18} />
            </TouchableOpacity>

            {/* DIVIDER */}
            {index !== preferenceOptions.length - 1 && (
              <View style={styles.divider} />
            )}
          </React.Fragment>
        ))}
      </View>
    </View>
  );
};

export default SettingsPreferences;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginTop: 32,
  },
  heading: {
    fontSize: 24,
    fontFamily: 'serif',
    color: '#24211E',
    marginBottom: 14,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F0BE7D',
    borderRadius: 17,
    paddingHorizontal: 14,
    paddingVertical: 2,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 55,
    paddingVertical: 15,
  },
  iconContainer: {
    width: 30,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    color: '#24211E',
    marginLeft: 14,
  },
  value: {
    fontSize: 14,
    color: '#77736D',
    marginRight: 17,
  },
  divider: {
    height: 1,
    backgroundColor: '#E9E5DF',
  },
});
