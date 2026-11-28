import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { useCart } from '../../context/CartContext';
import { useOrders } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';
import { UserAddress } from '../../types';

export default function CheckoutScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const {
    items,
    subtotal,
    discountAmount,
    shippingAmount,
    taxAmount,
    totalAmount,
    clearCart,
  } = useCart();
  const { addresses, createOrder } = useOrders();

  const [selectedAddress, setSelectedAddress] = useState<UserAddress>(
    addresses.find((a) => a.isDefault) || addresses[0]
  );

  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express' | 'overnight'>(
    'standard'
  );

  const [paymentMethod, setPaymentMethod] = useState<'apple_pay' | 'card' | 'cod'>('apple_pay');
  const [isProcessing, setIsProcessing] = useState(false);

  const shippingOptions = [
    {
      id: 'standard' as const,
      name: 'Standard Ground Delivery',
      time: '3-5 business days',
      cost: shippingAmount === 0 ? 'FREE' : `$${shippingAmount.toFixed(2)}`,
    },
    {
      id: 'express' as const,
      name: 'Express Priority Air',
      time: '1-2 business days',
      cost: '$14.99',
    },
    {
      id: 'overnight' as const,
      name: 'White Glove Concierge Overnight',
      time: 'Next business day by 10 AM',
      cost: '$24.99',
    },
  ];

  const paymentOptions = [
    {
      id: 'apple_pay' as const,
      name: 'Apple Pay / Digital Wallet',
      icon: 'logo-apple' as const,
      detail: 'Instant 1-touch checkout',
    },
    {
      id: 'card' as const,
      name: 'Credit or Debit Card',
      icon: 'card-outline' as const,
      detail: '•••• •••• •••• 4242',
    },
    {
      id: 'cod' as const,
      name: 'Pay on Delivery',
      icon: 'cash-outline' as const,
      detail: 'Cash or card upon concierge delivery',
    },
  ];

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      Alert.alert('Address Required', 'Please select or add a delivery address.');
      return;
    }

    setIsProcessing(true);
    try {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch {}

    // Simulated payment processing delay
    await new Promise((res) => setTimeout(res, 1400));

    // Create persistent order
    const orderItems = items.map((i) => ({
      productId: i.product.id,
      productName: i.product.name,
      productImage: i.product.images[0],
      brand: i.product.brand,
      colorName: i.selectedColor.name,
      size: i.selectedSize,
      price: i.product.price,
      quantity: i.quantity,
    }));

    const paymentLabel =
      paymentMethod === 'apple_pay'
        ? 'Apple Pay (•••• 4242)'
        : paymentMethod === 'card'
        ? 'Visa ending in 4242'
        : 'Cash on Delivery';

    const placedOrder = createOrder({
      status: 'confirmed',
      items: orderItems,
      subtotal,
      discount: discountAmount,
      shipping: shippingMethod === 'overnight' ? 24.99 : shippingMethod === 'express' ? 14.99 : shippingAmount,
      tax: taxAmount,
      total: totalAmount,
      deliveryAddress: selectedAddress,
      paymentMethod: paymentLabel,
      estimatedDelivery: '3 business days',
      trackingNumber: `NV-${Math.floor(10000000 + Math.random() * 90000000)}`,
    });

    clearCart();
    setIsProcessing(false);

    router.replace({
      pathname: '/checkout/success',
      params: { orderId: placedOrder.id },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Secure Checkout" showBack showCart={false} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Step 1: Delivery Address */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.headerLeft}>
              <View style={styles.stepCircle}>
                <Text style={styles.stepNumber}>1</Text>
              </View>
              <Text style={styles.cardTitle}>Delivery Address</Text>
            </View>
            <TouchableOpacity onPress={() => router.push('/addresses')}>
              <Text style={styles.changeLink}>Change</Text>
            </TouchableOpacity>
          </View>

          {selectedAddress ? (
            <View style={styles.addressBox}>
              <View style={styles.addressTitleRow}>
                <Ionicons name="location" size={16} color={COLORS.accent} />
                <Text style={styles.addressName}>{selectedAddress.recipientName}</Text>
                <Text style={styles.addressTag}>({selectedAddress.title})</Text>
              </View>
              <Text style={styles.addressLine}>{selectedAddress.street}</Text>
              <Text style={styles.addressLine}>
                {selectedAddress.city}, {selectedAddress.state} {selectedAddress.zipCode},{' '}
                {selectedAddress.country}
              </Text>
              <Text style={styles.addressPhone}>Phone: {selectedAddress.phone}</Text>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.addAddressPrompt}
              onPress={() => router.push('/addresses')}
            >
              <Ionicons name="add-circle-outline" size={20} color={COLORS.accent} />
              <Text style={styles.addAddressPromptText}>Add Delivery Address</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Step 2: Shipping Method */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.headerLeft}>
              <View style={styles.stepCircle}>
                <Text style={styles.stepNumber}>2</Text>
              </View>
              <Text style={styles.cardTitle}>Shipping Option</Text>
            </View>
          </View>

          {shippingOptions.map((opt) => {
            const isSelected = shippingMethod === opt.id;
            return (
              <TouchableOpacity
                key={opt.id}
                style={[styles.optionRow, isSelected && styles.selectedOptionRow]}
                onPress={() => setShippingMethod(opt.id)}
                activeOpacity={0.8}
              >
                <Ionicons
                  name={isSelected ? 'radio-button-on' : 'radio-button-off'}
                  size={20}
                  color={isSelected ? COLORS.primary : COLORS.textMuted}
                />
                <View style={styles.optionDetails}>
                  <Text style={styles.optionName}>{opt.name}</Text>
                  <Text style={styles.optionSub}>{opt.time}</Text>
                </View>
                <Text style={[styles.optionCost, isSelected && styles.selectedCost]}>
                  {opt.cost}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Step 3: Payment Method */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.headerLeft}>
              <View style={styles.stepCircle}>
                <Text style={styles.stepNumber}>3</Text>
              </View>
              <Text style={styles.cardTitle}>Payment Method</Text>
            </View>
          </View>

          {paymentOptions.map((opt) => {
            const isSelected = paymentMethod === opt.id;
            return (
              <TouchableOpacity
                key={opt.id}
                style={[styles.optionRow, isSelected && styles.selectedOptionRow]}
                onPress={() => setPaymentMethod(opt.id)}
                activeOpacity={0.8}
              >
                <Ionicons
                  name={isSelected ? 'radio-button-on' : 'radio-button-off'}
                  size={20}
                  color={isSelected ? COLORS.primary : COLORS.textMuted}
                />
                <View style={styles.iconSquare}>
                  <Ionicons name={opt.icon} size={20} color={COLORS.primary} />
                </View>
                <View style={styles.optionDetails}>
                  <Text style={styles.optionName}>{opt.name}</Text>
                  <Text style={styles.optionSub}>{opt.detail}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Order Summary Recap */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Payment Breakdown</Text>
          <View style={styles.line}>
            <Text style={styles.lineLabel}>Items Total ({items.length})</Text>
            <Text style={styles.lineVal}>${subtotal.toFixed(2)}</Text>
          </View>
          {discountAmount > 0 && (
            <View style={styles.line}>
              <Text style={[styles.lineLabel, { color: COLORS.success }]}>Discount</Text>
              <Text style={[styles.lineVal, { color: COLORS.success }]}>
                -${discountAmount.toFixed(2)}
              </Text>
            </View>
          )}
          <View style={styles.line}>
            <Text style={styles.lineLabel}>Delivery</Text>
            <Text style={styles.lineVal}>
              {shippingAmount === 0 ? 'FREE' : `$${shippingAmount.toFixed(2)}`}
            </Text>
          </View>
          <View style={styles.line}>
            <Text style={styles.lineLabel}>Tax (8%)</Text>
            <Text style={styles.lineVal}>${taxAmount.toFixed(2)}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.totalLine}>
            <Text style={styles.totalLabel}>Total Due</Text>
            <Text style={styles.totalVal}>${totalAmount.toFixed(2)}</Text>
          </View>
        </View>

        {/* Security assurance */}
        <View style={styles.securityRow}>
          <Ionicons name="lock-closed" size={14} color={COLORS.success} />
          <Text style={styles.securityText}>256-Bit SSL Encrypted & Secure Checkout</Text>
        </View>

        <Button
          title={isProcessing ? 'Authorizing Payment...' : `Place Order • $${totalAmount.toFixed(2)}`}
          onPress={handlePlaceOrder}
          loading={isProcessing}
          size="lg"
          style={styles.placeOrderBtn}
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
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xxxl,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.soft,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumber: {
    fontSize: 12,
    ...FONTS.bold,
    color: COLORS.secondary,
  },
  cardTitle: {
    fontSize: 15,
    ...FONTS.bold,
    color: COLORS.text,
  },
  changeLink: {
    fontSize: 13,
    ...FONTS.semiBold,
    color: COLORS.accent,
  },
  addressBox: {
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  addressTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  addressName: {
    fontSize: 14,
    ...FONTS.bold,
    color: COLORS.text,
  },
  addressTag: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  addressLine: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  addressPhone: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  addAddressPrompt: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.md,
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.md,
    gap: 8,
  },
  addAddressPromptText: {
    fontSize: 13,
    ...FONTS.semiBold,
    color: COLORS.accent,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.borderLight,
    marginBottom: 8,
    gap: 12,
  },
  selectedOptionRow: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.surfaceHighlight,
  },
  iconSquare: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionDetails: {
    flex: 1,
  },
  optionName: {
    fontSize: 13,
    ...FONTS.bold,
    color: COLORS.text,
  },
  optionSub: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  optionCost: {
    fontSize: 13,
    ...FONTS.semiBold,
    color: COLORS.text,
  },
  selectedCost: {
    color: COLORS.primary,
    ...FONTS.bold,
  },
  summaryCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    marginBottom: SPACING.md,
  },
  summaryTitle: {
    fontSize: 15,
    ...FONTS.bold,
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  line: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  lineLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  lineVal: {
    fontSize: 13,
    ...FONTS.semiBold,
    color: COLORS.text,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.borderLight,
    marginVertical: 10,
  },
  totalLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 4,
  },
  totalLabel: {
    fontSize: 16,
    ...FONTS.bold,
    color: COLORS.text,
  },
  totalVal: {
    fontSize: 20,
    ...FONTS.extraBold,
    color: COLORS.primary,
  },
  securityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: SPACING.md,
  },
  securityText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  placeOrderBtn: {
    width: '100%',
  },
});
