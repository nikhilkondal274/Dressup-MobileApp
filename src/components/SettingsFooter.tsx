import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import LogOut from '../assets/Icons/LogOut.svg';

export interface SettingsFooterProps {
  onSignOut?: () => void;
  appVersion?: string;
}

const SettingsFooter: React.FC<SettingsFooterProps> = ({
  onSignOut,
  appVersion = '1.0.0',
}) => {
  return (
    <View style={styles.container}>
      {/* SIGN OUT BUTTON */}
      <TouchableOpacity
        style={styles.signOutButton}
        activeOpacity={0.8}
        onPress={onSignOut}
      >
        <LogOut width={23} height={23} />

        <Text style={styles.signOutText}>
          Sign out
        </Text>
      </TouchableOpacity>

      {/* APP VERSION */}
      <Text style={styles.versionText}>
        App version {appVersion}
      </Text>

      {/* TAGLINE */}
      <Text style={styles.tagline}>
        Elegance in every thread.
      </Text>
    </View>
  );
};

export default SettingsFooter;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginTop: 32,
    paddingBottom: 25,
  },
  signOutButton: {
    height: 60,
    borderWidth: 1,
    borderColor: '#F0BE7D',
    borderRadius: 9,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  signOutText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#A93630',
  },
  versionText: {
    fontSize: 12,
    color: '#77736D',
    textAlign: 'center',
    marginTop: 34,
  },
  tagline: {
    fontSize: 16,
    fontFamily: 'serif',
    fontStyle: 'italic',
    color: '#A17B42',
    textAlign: 'center',
    marginTop: 10,
  },
});
