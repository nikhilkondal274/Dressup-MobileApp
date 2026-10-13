import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import BackArrow from '../assets/Icons/BackArrow.svg';
import { useNavigation } from '@react-navigation/native';

export interface NotificationHeaderProps {
  title?: string;
  onMarkAsReadPress?: () => void;
  showMarkAsRead?: boolean;
}

const NotificationHeader: React.FC<NotificationHeaderProps> = ({
  title = 'Notifications',
  onMarkAsReadPress,
  showMarkAsRead = true,
}) => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <TouchableOpacity
          onPress={() => navigation?.goBack?.()}
          style={styles.iconButton}
          activeOpacity={0.7}
        >
          <BackArrow width={24} height={24} />
        </TouchableOpacity>

        {showMarkAsRead && (
          <TouchableOpacity onPress={onMarkAsReadPress} activeOpacity={0.7}>
            <Text style={styles.markAsReadText}>Mark as read</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.titleText}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F9F7F2',
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 15,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconButton: {
    padding: 5,
    marginLeft: -5,
  },
  markAsReadText: {
    color: '#9C8C6C',
    fontSize: 14,
    fontWeight: '500',
  },
  titleText: {
    fontSize: 34,
    color: '#1A1A1A',
    fontFamily: 'serif',
  },
});

export default NotificationHeader;
