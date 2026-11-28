import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING } from '../../constants/theme';
import { useCart } from '../../context/CartContext';
import { useNotifications } from '../../context/NotificationContext';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  showCart?: boolean;
  showNotifications?: boolean;
  showSearch?: boolean;
  rightAction?: React.ReactNode;
  style?: ViewStyle;
  transparent?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  showBack = true,
  showCart = true,
  showNotifications = false,
  showSearch = false,
  rightAction,
  style,
  transparent = false,
}) => {
  const router = useRouter();
  const { itemCount } = useCart();
  const { unreadCount } = useNotifications();

  return (
    <View
      style={[
        styles.container,
        transparent ? styles.transparent : styles.solid,
        style,
      ]}
    >
      <View style={styles.leftContainer}>
        {showBack ? (
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => router.back()}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="chevron-back" size={24} color={COLORS.text} />
          </TouchableOpacity>
        ) : null}
      </View>

      <View style={styles.centerContainer}>
        {title ? (
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
        ) : null}
      </View>

      <View style={styles.rightContainer}>
        {rightAction ? (
          rightAction
        ) : (
          <View style={styles.actionRow}>
            {showSearch && (
              <TouchableOpacity
                style={styles.iconButton}
                onPress={() => router.push('/search')}
                activeOpacity={0.7}
              >
                <Ionicons name="search-outline" size={22} color={COLORS.text} />
              </TouchableOpacity>
            )}

            {showNotifications && (
              <TouchableOpacity
                style={styles.iconButton}
                onPress={() => router.push('/notifications')}
                activeOpacity={0.7}
              >
                <Ionicons name="notifications-outline" size={22} color={COLORS.text} />
                {unreadCount > 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            )}

            {showCart && (
              <TouchableOpacity
                style={styles.iconButton}
                onPress={() => router.push('/(tabs)/cart')}
                activeOpacity={0.7}
              >
                <Ionicons name="bag-handle-outline" size={22} color={COLORS.text} />
                {itemCount > 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>
                      {itemCount > 9 ? '9+' : itemCount}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
  },
  solid: {
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  transparent: {
    backgroundColor: 'transparent',
  },
  leftContainer: {
    width: 44,
    alignItems: 'flex-start',
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    fontSize: 17,
    ...FONTS.semiBold,
    color: COLORS.text,
    letterSpacing: -0.3,
  },
  rightContainer: {
    minWidth: 44,
    alignItems: 'flex-end',
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: COLORS.accent,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: COLORS.secondary,
    fontSize: 9,
    ...FONTS.bold,
  },
});
