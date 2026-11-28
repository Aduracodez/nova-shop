import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS, SPACING } from '../../constants/theme';
import { useCart } from '../../context/CartContext';

export const OrderSummaryCard: React.FC = () => {
  const {
    subtotal,
    discountAmount,
    shippingAmount,
    taxAmount,
    totalAmount,
    appliedVoucher,
    applyVoucher,
    removeVoucher,
  } = useCart();

  const [promoInput, setPromoInput] = useState('');
  const [promoMessage, setPromoMessage] = useState<{ text: string; isError: boolean } | null>(null);

  const handleApplyPromo = () => {
    if (!promoInput.trim()) return;
    const res = applyVoucher(promoInput);
    setPromoMessage({ text: res.message, isError: !res.success });
    if (res.success) {
      setPromoInput('');
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Order Summary</Text>

      {/* Promo Code Input */}
      {!appliedVoucher ? (
        <View style={styles.promoWrapper}>
          <View style={styles.promoInputRow}>
            <TextInput
              style={styles.promoInput}
              placeholder="Enter Promo Code (e.g. NOVA20)"
              placeholderTextColor={COLORS.textMuted}
              value={promoInput}
              onChangeText={(t) => {
                setPromoInput(t);
                setPromoMessage(null);
              }}
              autoCapitalize="characters"
            />
            <TouchableOpacity
              style={styles.applyBtn}
              onPress={handleApplyPromo}
              activeOpacity={0.8}
            >
              <Text style={styles.applyBtnText}>Apply</Text>
            </TouchableOpacity>
          </View>
          {promoMessage && (
            <Text
              style={[
                styles.promoFeedback,
                { color: promoMessage.isError ? COLORS.danger : COLORS.success },
              ]}
            >
              {promoMessage.text}
            </Text>
          )}
        </View>
      ) : (
        <View style={styles.appliedVoucherRow}>
          <View style={styles.voucherInfo}>
            <Ionicons name="pricetag" size={16} color={COLORS.success} />
            <Text style={styles.voucherCode}>{appliedVoucher.code}</Text>
            <Text style={styles.voucherDesc}>({appliedVoucher.discountPercent}% OFF)</Text>
          </View>
          <TouchableOpacity onPress={removeVoucher} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Ionicons name="close-circle" size={18} color={COLORS.textMuted} />
          </TouchableOpacity>
        </View>
      )}

      {/* Line items */}
      <View style={styles.lineRow}>
        <Text style={styles.lineLabel}>Subtotal</Text>
        <Text style={styles.lineValue}>${subtotal.toFixed(2)}</Text>
      </View>

      {discountAmount > 0 && (
        <View style={styles.lineRow}>
          <Text style={[styles.lineLabel, { color: COLORS.success }]}>Promo Discount</Text>
          <Text style={[styles.lineValue, { color: COLORS.success }]}>
            -${discountAmount.toFixed(2)}
          </Text>
        </View>
      )}

      <View style={styles.lineRow}>
        <View>
          <Text style={styles.lineLabel}>Delivery</Text>
          {subtotal > 100 && (
            <Text style={styles.freeBadge}>Free shipping unlocked!</Text>
          )}
        </View>
        <Text style={styles.lineValue}>
          {shippingAmount === 0 ? 'FREE' : `$${shippingAmount.toFixed(2)}`}
        </Text>
      </View>

      <View style={styles.lineRow}>
        <Text style={styles.lineLabel}>Estimated Tax (8%)</Text>
        <Text style={styles.lineValue}>${taxAmount.toFixed(2)}</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>${totalAmount.toFixed(2)}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    marginBottom: SPACING.xl,
  },
  cardTitle: {
    fontSize: 16,
    ...FONTS.bold,
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  promoWrapper: {
    marginBottom: SPACING.md,
  },
  promoInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.sm + 2,
    height: 46,
  },
  promoInput: {
    flex: 1,
    height: '100%',
    fontSize: 13,
    color: COLORS.text,
    ...FONTS.medium,
  },
  applyBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADIUS.sm,
  },
  applyBtnText: {
    fontSize: 12,
    ...FONTS.bold,
    color: COLORS.secondary,
  },
  promoFeedback: {
    fontSize: 12,
    ...FONTS.medium,
    marginTop: 4,
    paddingHorizontal: 2,
  },
  appliedVoucherRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.successLight,
    padding: SPACING.sm + 2,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.md,
  },
  voucherInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  voucherCode: {
    fontSize: 13,
    ...FONTS.bold,
    color: COLORS.success,
  },
  voucherDesc: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  lineRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm + 2,
  },
  lineLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    ...FONTS.regular,
  },
  lineValue: {
    fontSize: 14,
    ...FONTS.semiBold,
    color: COLORS.text,
  },
  freeBadge: {
    fontSize: 10,
    ...FONTS.bold,
    color: COLORS.success,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.borderLight,
    marginVertical: SPACING.sm + 4,
  },
  totalRow: {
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
  totalValue: {
    fontSize: 20,
    ...FONTS.extraBold,
    color: COLORS.primary,
  },
});
