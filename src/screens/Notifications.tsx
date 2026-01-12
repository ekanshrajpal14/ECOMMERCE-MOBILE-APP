import { View, Text, ScrollView } from 'react-native';
import React, { useState } from 'react';
import NotificationCard from '../components/comman/NotificationCard';
import { Notification } from '../types/types';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

const Notifications = () => {
  const insets = useSafeAreaInsets();

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      title: 'Order Confirmed',
      message:
        'Your order #ORD12345 has been confirmed and is being processed.',
      type: 'order',
      isRead: false,
      createdAt: '2026-01-10T10:30:00Z',
    },
    {
      id: 2,
      title: 'Order Shipped',
      message: 'Good news! Your order #ORD12345 has been shipped.',
      type: 'shipping',
      isRead: false,
      createdAt: '2026-01-11T08:15:00Z',
    },
    {
      id: 3,
      title: 'Out for Delivery',
      message: 'Your order #ORD12345 is out for delivery today.',
      type: 'delivery',
      isRead: true,
      createdAt: '2026-01-11T09:45:00Z',
    },
    {
      id: 4,
      title: 'Payment Successful',
      message: 'Payment of ₹1,499 was successful for order #ORD12345.',
      type: 'payment',
      isRead: true,
      createdAt: '2026-01-10T10:28:00Z',
    },
    {
      id: 5,
      title: 'Special Offer 🎉',
      message: 'Flat 20% off on electronics! Limited time offer.',
      type: 'promotion',
      isRead: false,
      createdAt: '2026-01-09T18:00:00Z',
    },
    {
      id: 6,
      title: 'Wishlist Item Back in Stock',
      message: 'The product in your wishlist is available now.',
      type: 'wishlist',
      isRead: true,
      createdAt: '2026-01-08T14:20:00Z',
    },
    {
      id: 7,
      title: 'Welcome to the ECOM APP',
      message: 'The product in your wishlist is available now.',
      type: 'wishlist',
      isRead: true,
      createdAt: '2026-01-08T14:20:00Z',
    },
  ]);

  return (
    <ScrollView style={{ padding: 30, backgroundColor: '#fff' }}>
      <View style={{ paddingBottom: insets.bottom +50 }}>
        <Text style={{ fontSize: 19, fontWeight: 700, marginBottom: 15 }}>
          Today
        </Text>
        <View style={{ gap: 20 }}>
          {notifications
            ? notifications.map(noti => (
                <NotificationCard
                  title={noti.title}
                  key={noti.id}
                  unread={!noti.isRead}
                />
              ))
            : null}
        </View>
      </View>
    </ScrollView>
  );
};

export default Notifications;
