import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { useOrders } from '../../context/OrderContext';
import { Header } from '../../components/common/Header';
import { EmptyState } from '../../components/common/EmptyState';
import { Order } from '../../types';

export default function OrdersScreen() {
  const router = useRouter();
  const { orders } = useOrders();
  const [activeTab, setActiveTab] = useState<'all' | 'transit' | 'delivered'>('all');

  const filteredOrders = orders.filter((o) => {
    if (activeTab === 'transit') {
      return o.status === 'shipped' || o.status === 'out_for_delivery' || o.status === 'confirmed';
    }
    if (activeTab === 'delivered') {
      return o.status === 'delivered';
    }
    return true;
  });

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'delivered':
        return { bg: COLORS.successLight, text: COLORS.success, label: 'Delivered' };
      case 'out_for_delivery':
      case 'shipped':
        return { bg: COLORS.accentLight, text: COLORS.accent, label: 'In Transit' };
      case 'confirmed':
      default:
        return { bg: COLORS.warningLight, text: COLORS.warning, label: 'Confirmed' };
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="My Orders" showBack showCart />

      {/* Filter Tabs */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'all' && styles.activeTabItem]}
          onPress={() => setActiveTab('all')}
        >
          <Text style={[styles.tabText, activeTab === 'all' && styles.activeTabText]}>
            All ({orders.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'transit' && styles.activeTabItem]}
          onPress={() => setActiveTab('transit')}
        >
          <Text style={[styles.tabText, activeTab === 'transit' && styles.activeTabText]}>
            In Transit
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'delivered' && styles.activeTabItem]}
          onPress={() => setActiveTab('delivered')}
        >
          <Text style={[styles.tabText, activeTab === 'delivered' && styles.activeTabText]}>
            Delivered
          </Text>
        </TouchableOpacity>
      </View>

      {filteredOrders.length === 0 ? (
        <EmptyState
          iconName="receipt-outline"
          title="No Orders Found"
          description="You haven't placed any orders in this category yet."
          buttonTitle="Start Shopping"
          onButtonPress={() => router.push('/(tabs)/explore')}
          style={{ flex: 1 }}
        />
      ) : (
        <FlatList
          data={filteredOrders}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const { bg, text, label } = getStatusColor(item.status);
            return (
              <TouchableOpacity
                style={styles.orderCard}
                onPress={() =>
                  router.push({
                    pathname: '/orders/[id]',
                    params: { id: item.id },
                  })
                }
                activeOpacity={0.88}
              >
                <View style={styles.orderTop}>
                  <View>
                    <Text style={styles.orderNumber}>{item.orderNumber}</Text>
                    <Text style={styles.orderDate}>{item.date}</Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: bg }]}>
                    <Text style={[styles.statusText, { color: text }]}>{label}</Text>
                  </View>
                </View>

                {/* Thumbnails row */}
                <View style={styles.thumbsRow}>
                  {item.items.slice(0, 3).map((prod, i) => (
                    <Image
                      key={i}
                      source={{ uri: prod.productImage }}
                      style={styles.thumbImage}
                      contentFit="cover"
                    />
                  ))}
                  {item.items.length > 3 && (
                    <View style={styles.moreCountBox}>
                      <Text style={styles.moreCountText}>+{item.items.length - 3}</Text>
                    </View>
                  )}

                  <View style={styles.orderRightInfo}>
                    <Text style={styles.itemsCount}>
                      {item.items.reduce((acc, curr) => acc + curr.quantity, 0)} items
                    </Text>
                    <Text style={styles.orderTotal}>${item.total.toFixed(2)}</Text>
                  </View>
                </View>

                <View style={styles.orderBottom}>
                  <Text style={styles.viewDetailsText}>View Order Details & Tracking</Text>
                  <Ionicons name="chevron-forward" size={16} color={COLORS.accent} />
                </View>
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
  tabBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    paddingHorizontal: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTabItem: {
    borderBottomColor: COLORS.primary,
  },
  tabText: {
    fontSize: 13,
    ...FONTS.medium,
    color: COLORS.textMuted,
  },
  activeTabText: {
    color: COLORS.primary,
    ...FONTS.bold,
  },
  listContent: {
    padding: SPACING.lg,
  },
  orderCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.soft,
  },
  orderTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },
  orderNumber: {
    fontSize: 15,
    ...FONTS.bold,
    color: COLORS.text,
  },
  orderDate: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: RADIUS.round,
  },
  statusText: {
    fontSize: 11,
    ...FONTS.bold,
    textTransform: 'uppercase',
  },
  thumbsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    gap: 8,
  },
  thumbImage: {
    width: 52,
    height: 52,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.surfaceHighlight,
  },
  moreCountBox: {
    width: 52,
    height: 52,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  moreCountText: {
    fontSize: 13,
    ...FONTS.bold,
    color: COLORS.textSecondary,
  },
  orderRightInfo: {
    marginLeft: 'auto',
    alignItems: 'flex-end',
  },
  itemsCount: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  orderTotal: {
    fontSize: 16,
    ...FONTS.bold,
    color: COLORS.primary,
    marginTop: 2,
  },
  orderBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: SPACING.md,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  viewDetailsText: {
    fontSize: 12,
    ...FONTS.semiBold,
    color: COLORS.accent,
  },
});
