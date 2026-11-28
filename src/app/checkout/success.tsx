import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { useOrders } from '../../context/OrderContext';
import { Button } from '../../components/common/Button';

export default function CheckoutSuccessScreen() {
  const router = useRouter();
  const { orderId } = useLocalSearchParams<{ orderId: string }>();
  const { getOrderById, orders } = useOrders();

  const order = (orderId ? getOrderById(orderId) : null) || orders[0];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Celebration Success Badge */}
        <View style={styles.iconCircle}>
          <Ionicons name="checkmark-sharp" size={48} color={COLORS.secondary} />
        </View>

        <Text style={styles.title}>Order Confirmed!</Text>
        <Text style={styles.subtitle}>
          Thank you for shopping with NOVA SHOP. We have received your order and our atelier is
          preparing your items.
        </Text>

        {/* Order Details Card */}
        {order && (
          <View style={styles.detailsCard}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Order Number</Text>
              <Text style={styles.detailValueBold}>{order.orderNumber}</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Estimated Delivery</Text>
              <Text style={styles.detailValue}>{order.estimatedDelivery}</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Delivery Address</Text>
              <Text style={styles.detailValueRight} numberOfLines={2}>
                {order.deliveryAddress?.street}, {order.deliveryAddress?.city}
              </Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Total Paid</Text>
              <Text style={styles.totalAmount}>${order.total.toFixed(2)}</Text>
            </View>
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.actions}>
          {order && (
            <Button
              title="Track Order Status"
              variant="primary"
              size="lg"
              onPress={() =>
                router.replace({
                  pathname: '/orders/[id]',
                  params: { id: order.id },
                })
              }
              icon={<Ionicons name="navigate-outline" size={18} color={COLORS.secondary} />}
              style={styles.trackBtn}
            />
          )}

          <Button
            title="Continue Shopping"
            variant="outline"
            size="lg"
            onPress={() => router.replace('/(tabs)')}
            style={styles.continueBtn}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.card,
  },
  scrollContent: {
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.xxxl,
    paddingBottom: SPACING.xxxl,
  },
  iconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: COLORS.success,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xl,
    ...SHADOWS.medium,
  },
  title: {
    fontSize: 26,
    ...FONTS.extraBold,
    color: COLORS.text,
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    ...FONTS.regular,
    textAlign: 'center',
    lineHeight: 20,
    maxWidth: 300,
    marginBottom: SPACING.xl,
  },
  detailsCard: {
    width: '100%',
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    marginBottom: SPACING.xxl,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  detailLabel: {
    fontSize: 13,
    color: COLORS.textMuted,
    ...FONTS.medium,
  },
  detailValue: {
    fontSize: 13,
    ...FONTS.semiBold,
    color: COLORS.text,
  },
  detailValueBold: {
    fontSize: 14,
    ...FONTS.bold,
    color: COLORS.primary,
  },
  detailValueRight: {
    fontSize: 13,
    ...FONTS.medium,
    color: COLORS.text,
    textAlign: 'right',
    maxWidth: 180,
  },
  totalAmount: {
    fontSize: 16,
    ...FONTS.extraBold,
    color: COLORS.primary,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.borderLight,
    marginVertical: 10,
  },
  actions: {
    width: '100%',
    gap: 12,
  },
  trackBtn: {
    width: '100%',
  },
  continueBtn: {
    width: '100%',
  },
});
