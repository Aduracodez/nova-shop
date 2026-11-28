import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { CartItem } from '../../types';
import { COLORS, FONTS, RADIUS, SPACING } from '../../constants/theme';
import { useCart } from '../../context/CartContext';

interface CartItemRowProps {
  item: CartItem;
}

export const CartItemRow: React.FC<CartItemRowProps> = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: item.product.images[0] }}
        style={styles.image}
        contentFit="cover"
        transition={200}
      />

      <View style={styles.details}>
        <View style={styles.headerRow}>
          <Text style={styles.brand} numberOfLines={1}>
            {item.product.brand}
          </Text>
          <TouchableOpacity
            onPress={() => removeFromCart(item.id)}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons name="trash-outline" size={18} color={COLORS.danger} />
          </TouchableOpacity>
        </View>

        <Text style={styles.name} numberOfLines={1}>
          {item.product.name}
        </Text>

        <View style={styles.variantRow}>
          <View style={styles.colorBadge}>
            <View
              style={[styles.colorDot, { backgroundColor: item.selectedColor.hex }]}
            />
            <Text style={styles.variantText}>{item.selectedColor.name}</Text>
          </View>

          {item.selectedSize && (
            <View style={styles.sizeBadge}>
              <Text style={styles.variantText}>Size: {item.selectedSize}</Text>
            </View>
          )}
        </View>

        <View style={styles.bottomRow}>
          <Text style={styles.price}>${item.product.price.toFixed(2)}</Text>

          <View style={styles.qtyControl}>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => updateQuantity(item.id, item.quantity - 1)}
              activeOpacity={0.7}
            >
              <Ionicons name="remove" size={16} color={COLORS.text} />
            </TouchableOpacity>

            <Text style={styles.qtyText}>{item.quantity}</Text>

            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => updateQuantity(item.id, item.quantity + 1)}
              activeOpacity={0.7}
            >
              <Ionicons name="add" size={16} color={COLORS.text} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  image: {
    width: 88,
    height: 104,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceHighlight,
  },
  details: {
    flex: 1,
    marginLeft: SPACING.md,
    justifyContent: 'space-between',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: {
    fontSize: 10,
    ...FONTS.bold,
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  name: {
    fontSize: 14,
    ...FONTS.semiBold,
    color: COLORS.text,
    marginTop: 2,
  },
  variantRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginVertical: 4,
  },
  colorBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: RADIUS.xs,
  },
  colorDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sizeBadge: {
    backgroundColor: COLORS.background,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: RADIUS.xs,
  },
  variantText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    ...FONTS.regular,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  price: {
    fontSize: 16,
    ...FONTS.bold,
    color: COLORS.primary,
  },
  qtyControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.round,
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  qtyBtn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: {
    fontSize: 13,
    ...FONTS.semiBold,
    color: COLORS.text,
    paddingHorizontal: 10,
  },
});
