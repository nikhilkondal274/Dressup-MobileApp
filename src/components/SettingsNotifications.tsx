import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Switch,
} from 'react-native';

import OrderBox2 from '../assets/Icons/OrderBox2.svg';
import Chat from '../assets/Icons/Chat.svg';
import Stars from '../assets/Icons/Stars.svg';

export interface NotificationOption {
  id: number;
  title: string;
  subtitle: string;
  enabled: boolean;
}

const SettingsNotifications: React.FC = () => {
  const [notifications, setNotifications] = useState<NotificationOption[]>([
    {
      id: 1,
      title: 'Order & tailoring updates',
      subtitle: 'Delivery, fittings & alterations',
      enabled: true,
    },
    {
      id: 2,
      title: 'WhatsApp updates',
      subtitle: 'Updates on your registered number',
      enabled: true,
    },
    {
      id: 3,
      title: 'New collections & offers',
      subtitle: 'Occasional inspiration from our atelier',
      enabled: false,
    },
  ]);

  const toggleNotification = (id: number) => {
    setNotifications(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, enabled: !item.enabled }
          : item
      )
    );
  };

  return (
    <View style={styles.container}>
      {/* HEADING */}
      <Text style={styles.heading}>
        Notifications
      </Text>

      {/* NOTIFICATION CARD */}
      <View style={styles.card}>
        {notifications.map((item, index) => (
          <React.Fragment key={item.id}>
            <View style={styles.optionRow}>
              {/* SVG ICONS */}
              {item.id === 1 && (
                <OrderBox2 width={20} height={20} />
              )}

              {item.id === 2 && (
                <Chat width={20} height={20} />
              )}

              {item.id === 3 && (
                <Stars width={20} height={20} />
              )}

              {/* CONTENT */}
              <View style={styles.content}>
                <Text style={styles.title}>
                  {item.title}
                </Text>

                <Text style={styles.subtitle}>
                  {item.subtitle}
                </Text>
              </View>

              {/* ON / OFF */}
              <Text
                style={[
                  styles.statusText,
                  {
                    color: item.enabled
                      ? '#004D35'
                      : '#77736D',
                  },
                ]}
              >
                {item.enabled ? 'On' : 'Off'}
              </Text>

              {/* TOGGLE */}
              <Switch
                value={item.enabled}
                onValueChange={() => toggleNotification(item.id)}
                trackColor={{
                  false: '#D9D9D6',
                  true: '#004D35',
                }}
                thumbColor="#FFFFFF"
                ios_backgroundColor="#D9D9D6"
                style={styles.switch}
              />
            </View>

            {/* DIVIDER */}
            {index !== notifications.length - 1 && (
              <View style={styles.divider} />
            )}
          </React.Fragment>
        ))}
      </View>
    </View>
  );
};

export default SettingsNotifications;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginTop: 28,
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
    paddingHorizontal: 15,
    paddingVertical: 4,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 75,
    paddingVertical: 12,
  },
  content: {
    flex: 1,
    marginLeft: 14,
    marginRight: 5,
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
  statusText: {
    fontSize: 12,
    marginRight: 8,
  },
  switch: {
    transform: [
      { scaleX: 0.85 },
      { scaleY: 0.85 },
    ],
  },
  divider: {
    height: 1,
    backgroundColor: '#E9E5DF',
  },
});
