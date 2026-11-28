import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { useOrders } from '../../context/OrderContext';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';

export default function OrderDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getOrderById, orders } = useOrders();

  const order = (id ? getOrderById(id) : null) || orders[0];

  if (!order) {
    return (
      <SafeAreaView style={styles.container}>
        <Header title="Order Details" showBack />
        <View style={styles.notFoundCenter}>
          <Text style={styles.notFoundText}>Order not found.</Text>
          <Button title="Back to Orders" onPress={() => router.replace('/orders')} />
        </View>
      </SafeAreaView>
    );
  }

  // Stepper logic
  const steps = [
    { title: 'Order Confirmed', time: 'Nov 24, 10:30 AM', done: true },
    { title: 'Atelier Processing & Quality Check', time: 'Nov 24, 02:15 PM', done: true },
    {
      title: 'Dispatched via Express Courier',
      time: 'Nov 25, 08:45 AM',
      done: order.status === 'shipped' || order.status === 'out_for_delivery' || order.status === 'delivered',
    },
    {
      title: 'Out for Concierge Delivery',
      time: 'Nov 27, 09:10 AM',
      done: order.status === 'out_for_delivery' || order.status === 'delivered',
    },
    {
      title: 'Delivered & Signed',
      time: order.status === 'delivered' ? 'Nov 27, 02:40 PM' : 'Expected in 1-2 days',
      done: order.status === 'delivered',
    },
  ];

  const handleCopyTracking = () => {
    Alert.alert('Tracking Copied', `Tracking #${order.trackingNumber || 'NV-82910'} copied to clipboard.`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title={`Order #${order.orderNumber}`} showBack showCart />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Status Header Banner */}
        <View style={styles.statusHeader}>
          <View style={styles.statusHeaderLeft}>
            <Text style={styles.statusTitle}>
              {order.status === 'delivered' ? 'Delivered 🎉' : 'In Transit 🚚'}
            </Text>
            <Text style={styles.statusSub}>Estimated arrival: {order.estimatedDelivery}</Text>
          </View>
          <View style={styles.carrierBadge}>
            <Text style={styles.carrierText}>FedEx Express</Text>
          </View>
        </View>

        {/* Tracking number banner */}
        {order.trackingNumber && (
          <TouchableOpacity
            style={styles.trackingCard}
            onPress={handleCopyTracking}
            activeOpacity={0.8}
          >
            <View>
              <Text style={styles.trackingLabel}>TRACKING NUMBER</Text>
              <Text style={styles.trackingCode}>{order.trackingNumber}</Text>
            </View>
            <View style={styles.copyBtn}>
              <Ionicons name="copy-outline" size={16} color={COLORS.accent} />
              <Text style={styles.copyText}>Copy</Text>
            </View>
          </TouchableOpacity>
        )}

        {/* Timeline Stepper */}
        <View style={styles.card}>
          <Text style={styles.cardSectionTitle}>Delivery Progress</Text>
          <View style={styles.timeline}>
            {steps.map((st, idx) => {
              const isLast = idx === steps.length - 1;
              return (
                <View key={idx} style={styles.timelineItem}>
                  <View style={styles.timelineLeftCol}>
                    <View
                      style={[
                        styles.timelineDot,
                        st.done ? styles.timelineDotDone : styles.timelineDotPending,
                      ]}
                    >
                      {st.done && (
                        <Ionicons name="checkmark" size={12} color={COLORS.secondary} />
                      )}
                    </View>
                    {!isLast && (
                      <View
                        style={[
                          styles.timelineLine,
                          st.done ? styles.timelineLineDone : styles.timelineLinePending,
                        ]}
                      />
                    )}
                  </View>

                  <View style={styles.timelineContent}>
                    <Text
                      style={[
                        styles.timelineStepTitle,
                        st.done && styles.timelineStepTitleDone,
                      ]}
                    >
                      {st.title}
                    </Text>
                    <Text style={styles.timelineStepTime}>{st.time}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        {/* Items in this order */}
        <View style={styles.card}>
          <Text style={styles.cardSectionTitle}>Items Ordered ({order.items.length})</Text>
          {order.items.map((it, idx) => (
            <View key={idx} style={styles.itemRow}>
              <Image
                source={{ uri: it.productImage }}
                style={styles.itemImg}
                contentFit="cover"
              />
              <View style={styles.itemDetails}>
                <Text style={styles.itemBrand}>{it.brand}</Text>
                <Text style={styles.itemName} numberOfLines={1}>
                  {it.productName}
                </Text>
                <Text style={styles.itemVariant}>
                  Color: {it.colorName} {it.size ? `• Size: ${it.size}` : ''}
                </Text>
                <View style={styles.itemPriceQty}>
                  <Text style={styles.itemPrice}>${it.price.toFixed(2)}</Text>
                  <Text style={styles.itemQty}>Qty: {it.quantity}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Delivery Address */}
        <View style={styles.card}>
          <Text style={styles.cardSectionTitle}>Delivery Address</Text>
          <View style={styles.addressBox}>
            <Text style={styles.recipientName}>{order.deliveryAddress?.recipientName}</Text>
            <Text style={styles.addressText}>{order.deliveryAddress?.street}</Text>
            <Text style={styles.addressText}>
              {order.deliveryAddress?.city}, {order.deliveryAddress?.state}{' '}
              {order.deliveryAddress?.zipCode}
            </Text>
            <Text style={styles.addressPhone}>Phone: {order.deliveryAddress?.phone}</Text>
          </View>
        </View>

        {/* Payment Summary */}
        <View style={styles.card}>
          <Text style={styles.cardSectionTitle}>Payment Receipt</Text>
          <View style={styles.costRow}>
            <Text style={styles.costLabel}>Subtotal</Text>
            <Text style={styles.costVal}>${order.subtotal.toFixed(2)}</Text>
          </View>
          {order.discount > 0 && (
            <View style={styles.costRow}>
              <Text style={[styles.costLabel, { color: COLORS.success }]}>Promo Discount</Text>
              <Text style={[styles.costVal, { color: COLORS.success }]}>
                -${order.discount.toFixed(2)}
              </Text>
            </View>
          )}
          <View style={styles.costRow}>
            <Text style={styles.costLabel}>Delivery</Text>
            <Text style={styles.costVal}>
              {order.shipping === 0 ? 'FREE' : `$${order.shipping.toFixed(2)}`}
            </Text>
          </View>
          <View style={styles.costRow}>
            <Text style={styles.costLabel}>Estimated Tax</Text>
            <Text style={styles.costVal}>${order.tax.toFixed(2)}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Paid</Text>
            <Text style={styles.totalVal}>${order.total.toFixed(2)}</Text>
          </View>
          <View style={styles.paymentMethodNotice}>
            <Ionicons name="card-outline" size={16} color={COLORS.textSecondary} />
            <Text style={styles.paymentMethodText}>Paid with {order.paymentMethod}</Text>
          </View>
        </View>

        {/* Concierge Support CTA */}
        <Button
          title="Contact VIP Concierge Support"
          variant="outline"
          size="lg"
          onPress={() =>
            Alert.alert(
              'VIP Concierge Support',
              'Our 24/7 dedicated personal shopping concierge is available via live chat or concierge@novashop.com'
            )
          }
          icon={<Ionicons name="chatbubbles-outline" size={18} color={COLORS.primary} />}
          style={styles.supportBtn}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  notFoundCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  notFoundText: {
    fontSize: 16,
    ...FONTS.bold,
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xxxl,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    ...SHADOWS.medium,
  },
  statusHeaderLeft: {
    flex: 1,
  },
  statusTitle: {
    fontSize: 18,
    ...FONTS.bold,
    color: COLORS.secondary,
    marginBottom: 4,
  },
  statusSub: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.75)',
  },
  carrierBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADIUS.round,
  },
  carrierText: {
    fontSize: 11,
    ...FONTS.bold,
    color: COLORS.secondary,
  },
  trackingCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.soft,
  },
  trackingLabel: {
    fontSize: 10,
    ...FONTS.bold,
    color: COLORS.textMuted,
    letterSpacing: 0.5,
  },
  trackingCode: {
    fontSize: 15,
    ...FONTS.bold,
    color: COLORS.primary,
    marginTop: 2,
  },
  copyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.accentLight,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.round,
    gap: 4,
  },
  copyText: {
    fontSize: 12,
    ...FONTS.bold,
    color: COLORS.accent,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.soft,
  },
  cardSectionTitle: {
    fontSize: 15,
    ...FONTS.bold,
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  timeline: {
    paddingLeft: 4,
  },
  timelineItem: {
    flexDirection: 'row',
    minHeight: 52,
  },
  timelineLeftCol: {
    alignItems: 'center',
    width: 28,
  },
  timelineDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timelineDotDone: {
    backgroundColor: COLORS.success,
  },
  timelineDotPending: {
    backgroundColor: COLORS.border,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    marginVertical: 4,
  },
  timelineLineDone: {
    backgroundColor: COLORS.success,
  },
  timelineLinePending: {
    backgroundColor: COLORS.borderLight,
  },
  timelineContent: {
    flex: 1,
    paddingLeft: 10,
    paddingBottom: 16,
  },
  timelineStepTitle: {
    fontSize: 13,
    ...FONTS.medium,
    color: COLORS.textSecondary,
  },
  timelineStepTitleDone: {
    ...FONTS.bold,
    color: COLORS.text,
  },
  timelineStepTime: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  itemImg: {
    width: 60,
    height: 60,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceHighlight,
  },
  itemDetails: {
    flex: 1,
    marginLeft: SPACING.md,
  },
  itemBrand: {
    fontSize: 10,
    ...FONTS.bold,
    color: COLORS.textMuted,
    textTransform: 'uppercase',
  },
  itemName: {
    fontSize: 13,
    ...FONTS.semiBold,
    color: COLORS.text,
    marginTop: 2,
  },
  itemVariant: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginVertical: 2,
  },
  itemPriceQty: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemPrice: {
    fontSize: 13,
    ...FONTS.bold,
    color: COLORS.primary,
  },
  itemQty: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  addressBox: {
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
  },
  recipientName: {
    fontSize: 14,
    ...FONTS.bold,
    color: COLORS.text,
    marginBottom: 4,
  },
  addressText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  addressPhone: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  costRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  costLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  costVal: {
    fontSize: 13,
    ...FONTS.semiBold,
    color: COLORS.text,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.borderLight,
    marginVertical: 8,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 15,
    ...FONTS.bold,
    color: COLORS.text,
  },
  totalVal: {
    fontSize: 18,
    ...FONTS.extraBold,
    color: COLORS.primary,
  },
  paymentMethodNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  paymentMethodText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  supportBtn: {
    width: '100%',
    marginTop: SPACING.sm,
  },
});
