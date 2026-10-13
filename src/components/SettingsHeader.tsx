import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import BackArrow from '../assets/Icons/BackArrow.svg';

export interface SettingsHeaderProps {
  backTitle?: string;
}

const SettingsHeader: React.FC<SettingsHeaderProps> = ({
  backTitle = 'Account',
}) => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      {/* BACK BUTTON */}
      <TouchableOpacity
        style={styles.backRow}
        activeOpacity={0.7}
        onPress={() => navigation?.goBack?.()}
      >
        <BackArrow width={20} height={20} />
        <Text style={styles.backText}>
          {backTitle}
        </Text>
      </TouchableOpacity>

      {/* HEADING */}
      <Text style={styles.heading}>
        Settings
      </Text>

      {/* DESCRIPTION */}
      <Text style={styles.description}>
        Your account, thoughtfully personalised.
      </Text>
    </View>
  );
};

export default SettingsHeader;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FAF9F5',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 20,
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: 22,
  },
  backText: {
    fontSize: 13,
    color: '#777777',
    marginLeft: 8,
  },
  heading: {
    fontSize: 32,
    fontFamily: 'serif',
    fontWeight: '400',
    color: '#24211E',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#777777',
    lineHeight: 21,
  },
});
