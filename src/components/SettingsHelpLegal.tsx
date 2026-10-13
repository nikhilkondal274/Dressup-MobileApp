import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import ContactIcon from '../assets/Icons/ContactIcon.svg';
import Scissors from '../assets/Icons/Scissors.svg';
import PrivacyIcon from '../assets/Icons/PrivacyIcon.svg';
import TermsIcon from '../assets/Icons/TermsIcon.svg';
import RightArroww from '../assets/Icons/RightArroww.svg';

export interface SettingsHelpLegalProps {
  onContactPress?: () => void;
  onReturnsPress?: () => void;
  onPrivacyPress?: () => void;
  onTermsPress?: () => void;
}

const SettingsHelpLegal: React.FC<SettingsHelpLegalProps> = ({
  onContactPress,
  onReturnsPress,
  onPrivacyPress,
  onTermsPress,
}) => {
  const helpOptions = [
    {
      id: 1,
      title: 'Contact the atelier',
      subtitle: 'Personal assistance with every order',
      onPress: onContactPress,
    },
    {
      id: 2,
      title: 'Returns & alterations',
      onPress: onReturnsPress,
    },
    {
      id: 3,
      title: 'Privacy policy',
      onPress: onPrivacyPress,
    },
    {
      id: 4,
      title: 'Terms of use',
      onPress: onTermsPress,
    },
  ];

  return (
    <View style={styles.container}>
      {/* HEADING */}
      <Text style={styles.heading}>
        Help & legal
      </Text>

      {/* HELP CARD */}
      <View style={styles.card}>
        {helpOptions.map((item, index) => (
          <React.Fragment key={item.id}>
            <TouchableOpacity
              style={styles.optionRow}
              activeOpacity={0.7}
              onPress={item.onPress}
            >
              {/* LEFT SVG ICONS */}
              <View style={styles.iconContainer}>
                {item.id === 1 && (
                  <ContactIcon width={20} height={20} />
                )}

                {item.id === 2 && (
                  <Scissors width={20} height={20} />
                )}

                {item.id === 3 && (
                  <PrivacyIcon width={23} height={20} />
                )}

                {item.id === 4 && (
                  <TermsIcon width={20} height={20} />
                )}
              </View>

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

              {/* RIGHT ARROW */}
              <RightArroww width={18} height={18} />
            </TouchableOpacity>

            {/* DIVIDER */}
            {index !== helpOptions.length - 1 && (
              <View style={styles.divider} />
            )}
          </React.Fragment>
        ))}
      </View>
    </View>
  );
};

export default SettingsHelpLegal;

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
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 3,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 54,
    paddingVertical: 14,
  },
  iconContainer: {
    width: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    marginLeft: 15,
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
    marginTop: 6,
    lineHeight: 18,
  },
  divider: {
    height: 1,
    backgroundColor: '#E9E5DF',
  },
});
