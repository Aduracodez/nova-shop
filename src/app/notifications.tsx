import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../constants/theme';
import { useNotifications } from '../context/NotificationContext';
import { Header } from '../components/common/Header';
import { EmptyState } from '../components/common/EmptyState';
import { AppNotification } from '../types';

export default function NotificationsScreen() {
  const router = useRouter();
  const { notifications, unreadCount, markAsRead, markAllAsRead, clearNotifications } =
    useNotifications();

  const getIconForType = (type: AppNotification['type']) => {
    switch (type) {
      case 'order':
      case 'delivery':
        return { name: 'cube-outline' as const, bg: COLORS.accentLight, color: COLORS.accent };
      case 'promo':
        return { name: 'pricetag-outline' as const, bg: COLORS.warningLight, color: COLORS.warning };
      case 'system':
      default:
        return { name: 'notifications-outline' as const, bg: COLORS.successLight, color: COLORS.success };
    }
  };

  const handleNotificationPress = (notif: AppNotification) => {
    markAsRead(notif.id);
    if (notif.orderId) {
      router.push({
        pathname: '/orders/[id]',
        params: { id: notif.orderId },
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header
        title="Notifications"
        showBack
        showCart
        rightAction={
          notifications.length > 0 ? (
            <TouchableOpacity onPress={markAllAsRead} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <Text style={styles.markReadText}>Mark Read</Text>
            </TouchableOpacity>
          ) : null
        }
      />

      {notifications.length === 0 ? (
        <EmptyState
          iconName="notifications-outline"
          title="No Notifications"
          description="You are all caught up! Order updates, seasonal promotions, and delivery alerts will appear here."
          buttonTitle="Explore Products"
          onButtonPress={() => router.push('/(tabs)/explore')}
          style={{ flex: 1 }}
        />
      ) : (
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const { name, bg, color } = getIconForType(item.type);
            return (
              <TouchableOpacity
                style={[styles.notifCard, !item.read && styles.unreadCard]}
                onPress={() => handleNotificationPress(item)}
                activeOpacity={0.8}
              >
                <View style={[styles.iconCircle, { backgroundColor: bg }]}>
                  <Ionicons name={name} size={20} color={color} />
                </View>

                <View style={styles.textContent}>
                  <View style={styles.titleRow}>
                    <Text style={[styles.title, !item.read && styles.unreadTitle]}>
                      {item.title}
                    </Text>
                    <Text style={styles.dateText}>{item.date}</Text>
                  </View>

                  <Text style={styles.message} numberOfLines={2}>
                    {item.message}
                  </Text>
                </View>

                {!item.read && <View style={styles.unreadDot} />}
              </TouchableOpacity>
            );
          }}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  markReadText: {
    fontSize: 13,
    ...FONTS.semiBold,
    color: COLORS.accent,
  },
  listContent: {
    padding: SPACING.lg,
  },
  notifCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.sm + 2,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.soft,
  },
  unreadCard: {
    borderColor: COLORS.accent,
    backgroundColor: '#FAFBFD',
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  textContent: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: {
    fontSize: 14,
    ...FONTS.medium,
    color: COLORS.text,
  },
  unreadTitle: {
    ...FONTS.bold,
  },
  dateText: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  message: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 16,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.accent,
    marginLeft: 8,
  },
});
