import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

export interface NotificationCardProps {
  icon: React.ReactNode;
  title: string;
  message: string;
  time: string;
  unread?: boolean;
  onPress?: () => void;
}

const NotificationCard: React.FC<NotificationCardProps> = ({
  icon,
  title,
  message,
  time,
  unread = false,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Icon */}
      <View style={styles.iconContainer}>
        {icon}
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>
          {title}
        </Text>

        <Text style={styles.message}>
          {message}
        </Text>

        <Text style={styles.time}>
          {time}
        </Text>
      </View>

      {/* Unread Dot */}
      {unread && <View style={styles.unreadDot} />}
    </TouchableOpacity>
  );
};

export default NotificationCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 3,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F7F4E9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  content: {
    flex: 1,
    paddingRight: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#252525',
    marginBottom: 4,
  },
  message: {
    fontSize: 13,
    lineHeight: 18,
    color: '#454545',
  },
  time: {
    fontSize: 12,
    color: '#777777',
    marginTop: 5,
  },
  unreadDot: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4CAF72',
  },
});
