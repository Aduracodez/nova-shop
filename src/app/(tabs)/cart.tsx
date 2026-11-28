import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { useCart } from '../../context/CartContext';
import { Header } from '../../components/common/Header';
import { CartItemRow } from '../../components/cart/CartItemRow';
import { OrderSummaryCard } from '../../components/cart/OrderSummaryCard';
import { EmptyState } from '../../components/common/EmptyState';
import { Button } from '../../components/common/Button';

export default function CartScreen() {
  const router = useRouter();
  const { items, itemCount, totalAmount, clearCart } = useCart();

  return (
    <SafeAreaView style={styles.container}>
      <Header
        title="Shopping Bag"
        showBack={false}
        showCart={false}
        rightAction={
          items.length > 0 ? (
            <TouchableOpacity onPress={clearCart} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <Text style={styles.clearText}>Clear</Text>
            </TouchableOpacity>
          ) : null
        }
      />

      {items.length === 0 ? (
        <EmptyState
          iconName="bag-handle-outline"
          title="Your Bag is Empty"
          description="Looks like you haven't added anything to your cart yet. Explore our premier collections and discover bespoke pieces."
          buttonTitle="Start Shopping"
          onButtonPress={() => router.push('/(tabs)/explore')}
          style={{ flex: 1 }}
        />
      ) : (
        <View style={styles.content}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {/* Bag items count */}
            <View style={styles.itemsHeader}>
              <Text style={styles.itemsCountText}>
                {itemCount} {itemCount === 1 ? 'item' : 'items'} in your bag
              </Text>
              <Text style={styles.freeShippingNotice}>
                {totalAmount > 100
                  ? '✓ Free Express Delivery included'
                  : `Add $${(100 - totalAmount).toFixed(2)} for free delivery`}
              </Text>
            </View>

            {/* Item Rows */}
            {items.map((item) => (
              <CartItemRow key={item.id} item={item} />
            ))}

            {/* Order summary card with voucher code input */}
            <OrderSummaryCard />
          </ScrollView>

          {/* Sticky Checkout Bar */}
          <View style={styles.checkoutBar}>
            <View style={styles.priceColumn}>
              <Text style={styles.barLabel}>Total Amount</Text>
              <Text style={styles.barPrice}>${totalAmount.toFixed(2)}</Text>
            </View>

            <Button
              title="Proceed to Checkout"
              onPress={() => router.push('/checkout')}
              size="lg"
              icon={<Ionicons name="lock-closed" size={16} color={COLORS.secondary} />}
              style={styles.checkoutBtn}
            />
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
  },
  clearText: {
    fontSize: 13,
    ...FONTS.semiBold,
    color: COLORS.danger,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: 110,
  },
  itemsHeader: {
    marginBottom: SPACING.md,
  },
  itemsCountText: {
    fontSize: 14,
    ...FONTS.bold,
    color: COLORS.text,
  },
  freeShippingNotice: {
    fontSize: 12,
    color: COLORS.success,
    ...FONTS.medium,
    marginTop: 2,
  },
  checkoutBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.card,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...SHADOWS.elevated,
  },
  priceColumn: {
    flex: 1,
  },
  barLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
    ...FONTS.medium,
    textTransform: 'uppercase',
  },
  barPrice: {
    fontSize: 20,
    ...FONTS.extraBold,
    color: COLORS.primary,
  },
  checkoutBtn: {
    flex: 1.5,
    marginLeft: SPACING.md,
  },
});
