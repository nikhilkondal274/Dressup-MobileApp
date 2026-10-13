import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import LockIcon from '../assets/Icons/LockIcon.svg';
import ShieldIcon from '../assets/Icons/ShieldIcon.svg';
import DownloadIcon from '../assets/Icons/DownloadIcon.svg';
import DeleteIcon from '../assets/Icons/DeleteIcon.svg';
import RightArroww from '../assets/Icons/RightArroww.svg';

export interface SettingsPrivacyProps {
  onSecurityPress?: () => void;
  onMeasurementPress?: () => void;
  onDownloadPress?: () => void;
  onDeletePress?: () => void;
}

const SettingsPrivacy: React.FC<SettingsPrivacyProps> = ({
  onSecurityPress,
  onMeasurementPress,
  onDownloadPress,
  onDeletePress,
}) => {
  const privacyOptions = [
    {
      id: 1,
      title: 'Sign-in & security',
      subtitle: 'Password & trusted devices',
      onPress: onSecurityPress,
    },
    {
      id: 2,
      title: 'Measurement privacy',
      subtitle: 'Control access to your body scans',
      onPress: onMeasurementPress,
    },
    {
      id: 3,
      title: 'Download my data',
      subtitle: 'Request a copy of your personal data',
      onPress: onDownloadPress,
    },
    {
      id: 4,
      title: 'Delete account',
      onPress: onDeletePress,
    },
  ];

  return (
    <View style={styles.container}>
      {/* HEADING */}
      <Text style={styles.heading}>
        Privacy & security
      </Text>

      {/* PRIVACY CARD */}
      <View style={styles.card}>
        {privacyOptions.map((item, index) => (
          <React.Fragment key={item.id}>
            <TouchableOpacity
              style={styles.optionRow}
              activeOpacity={0.7}
              onPress={item.onPress}
            >
              {/* SVG ICONS */}
              <View style={styles.iconContainer}>
                {item.id === 1 && (
                  <LockIcon width={20} height={20} />
                )}

                {item.id === 2 && (
                  <ShieldIcon width={20} height={20} />
                )}

                {item.id === 3 && (
                  <DownloadIcon width={20} height={20} />
                )}

                {item.id === 4 && (
                  <DeleteIcon width={20} height={20} />
                )}
              </View>

              {/* CONTENT */}
              <View style={styles.content}>
                <Text
                  style={[
                    styles.title,
                    item.id === 4 && styles.deleteText,
                  ]}
                >
                  {item.title}
                </Text>

                {item.subtitle && (
                  <Text style={styles.subtitle}>
                    {item.subtitle}
                  </Text>
                )}
              </View>

              {/* RIGHT ARROW */}
              <RightArroww width={18} height={18} />
            </TouchableOpacity>

            {/* DIVIDER */}
            {index !== privacyOptions.length - 1 && (
              <View style={styles.divider} />
            )}
          </React.Fragment>
        ))}
      </View>
    </View>
  );
};

export default SettingsPrivacy;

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
    borderRadius: 15,
    paddingHorizontal: 14,
    paddingVertical: 3,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 69,
    paddingVertical: 13,
  },
  iconContainer: {
    width: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    marginLeft: 14,
    marginRight: 8,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#24211E',
  },
  subtitle: {
    fontSize: 12,
    color: '#77736D',
    marginTop: 5,
    lineHeight: 17,
  },
  deleteText: {
    color: '#B3261E',
  },
  divider: {
    height: 1,
    backgroundColor: '#E9E5DF',
  },
});
