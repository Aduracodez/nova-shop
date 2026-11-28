import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { INITIAL_PRODUCTS } from '../../data/mockData';
import { ProductColor } from '../../types';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { ProductHorizontalCard } from '../../components/product/ProductHorizontalCard';

const { width } = Dimensions.get('window');

export default function ProductDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const product = INITIAL_PRODUCTS.find((p) => p.id === id) || INITIAL_PRODUCTS[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    product.sizes ? product.sizes[0] : undefined
  );
  const [quantity, setQuantity] = useState(1);
  const [addedSuccess, setAddedSuccess] = useState(false);

  const isFavorited = isInWishlist(product.id);

  // Related products from the same category
  const relatedProducts = INITIAL_PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  );

  const handleAddToCart = () => {
    try {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch {}
    addToCart(product, selectedColor, selectedSize, quantity);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2500);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedColor, selectedSize, quantity);
    router.push('/checkout');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Floating Top Nav */}
      <View style={styles.topNav}>
        <TouchableOpacity
          style={styles.navIconBtn}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back" size={20} color={COLORS.text} />
        </TouchableOpacity>

        <View style={styles.topNavActions}>
          <TouchableOpacity
            style={styles.navIconBtn}
            onPress={() => toggleWishlist(product)}
            activeOpacity={0.8}
          >
            <Ionicons
              name={isFavorited ? 'heart' : 'heart-outline'}
              size={20}
              color={isFavorited ? COLORS.danger : COLORS.text}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navIconBtn}
            onPress={() => router.push('/(tabs)/cart')}
            activeOpacity={0.8}
          >
            <Ionicons name="bag-handle-outline" size={20} color={COLORS.text} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollBody}>
        {/* Gallery Carousel */}
        <View style={styles.galleryContainer}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => {
              const slide = Math.round(e.nativeEvent.contentOffset.x / width);
              setActiveImageIndex(slide);
            }}
          >
            {product.images.map((imgUri, index) => (
              <View key={index} style={styles.imageSlide}>
                <Image source={{ uri: imgUri }} style={styles.productImage} contentFit="cover" />
              </View>
            ))}
          </ScrollView>

          {/* Dots Indicator */}
          {product.images.length > 1 && (
            <View style={styles.dotsRow}>
              {product.images.map((_, idx) => (
                <View
                  key={idx}
                  style={[styles.dot, activeImageIndex === idx && styles.activeDot]}
                />
              ))}
            </View>
          )}
        </View>

        {/* Product Information */}
        <View style={styles.infoSheet}>
          <View style={styles.brandRatingRow}>
            <Text style={styles.brand}>{product.brand}</Text>
            <View style={styles.ratingBox}>
              <Ionicons name="star" size={14} color={COLORS.gold} />
              <Text style={styles.ratingVal}>{product.rating.toFixed(1)}</Text>
              <Text style={styles.ratingCount}>({product.ratingCount} reviews)</Text>
            </View>
          </View>

          <Text style={styles.productName}>{product.name}</Text>

          {/* Price Row */}
          <View style={styles.priceRow}>
            <Text style={styles.price}>${product.price.toFixed(2)}</Text>
            {product.originalPrice && (
              <Text style={styles.originalPrice}>${product.originalPrice.toFixed(2)}</Text>
            )}
            {product.discountPercent && (
              <Badge label={`Save ${product.discountPercent}%`} variant="discount" />
            )}
            <View style={styles.stockBadge}>
              <View style={styles.stockIndicator} />
              <Text style={styles.stockText}>
                {product.inStock ? `In Stock (${product.stockCount} left)` : 'Out of Stock'}
              </Text>
            </View>
          </View>

          {/* Color Variation Selector */}
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>
              Color: <Text style={styles.selectedVariantName}>{selectedColor.name}</Text>
            </Text>
            <View style={styles.colorRow}>
              {product.colors.map((c) => {
                const isSelected = selectedColor.name === c.name;
                return (
                  <TouchableOpacity
                    key={c.name}
                    style={[styles.colorRing, isSelected && styles.selectedColorRing]}
                    onPress={() => setSelectedColor(c)}
                    activeOpacity={0.8}
                  >
                    <View style={[styles.colorDot, { backgroundColor: c.hex }]} />
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Size Variation Selector */}
          {product.sizes && product.sizes.length > 0 && (
            <View style={styles.section}>
              <View style={styles.sizeHeader}>
                <Text style={styles.sectionLabel}>
                  Size: <Text style={styles.selectedVariantName}>{selectedSize}</Text>
                </Text>
                <TouchableOpacity onPress={() => Alert.alert('Size Guide', 'True to standard international sizing. Model wears size M.')}>
                  <Text style={styles.sizeGuideLink}>Size Guide</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.sizesRow}>
                {product.sizes.map((s) => {
                  const isSelected = selectedSize === s;
                  return (
                    <TouchableOpacity
                      key={s}
                      style={[styles.sizePill, isSelected && styles.selectedSizePill]}
                      onPress={() => setSelectedSize(s)}
                      activeOpacity={0.8}
                    >
                      <Text style={[styles.sizeText, isSelected && styles.selectedSizeText]}>
                        {s}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          )}

          {/* Quantity Selector */}
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Quantity</Text>
            <View style={styles.qtyControl}>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Ionicons name="remove" size={18} color={COLORS.text} />
              </TouchableOpacity>
              <Text style={styles.qtyVal}>{quantity}</Text>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => setQuantity(quantity + 1)}
              >
                <Ionicons name="add" size={18} color={COLORS.text} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.descriptionText}>{product.description}</Text>
          </View>

          {/* Highlights & Features */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Key Features</Text>
            {product.features.map((feat, i) => (
              <View key={i} style={styles.featureItem}>
                <Ionicons name="checkmark-circle" size={16} color={COLORS.success} />
                <Text style={styles.featureText}>{feat}</Text>
              </View>
            ))}
          </View>

          {/* Shipping & Delivery perks */}
          <View style={styles.perksCard}>
            <View style={styles.perkRow}>
              <Ionicons name="airplane-outline" size={20} color={COLORS.accent} />
              <View style={styles.perkTextGroup}>
                <Text style={styles.perkTitle}>Free Express Global Delivery</Text>
                <Text style={styles.perkSub}>Delivery estimated in 2-4 business days.</Text>
              </View>
            </View>
            <View style={styles.perkDivider} />
            <View style={styles.perkRow}>
              <Ionicons name="shield-checkmark-outline" size={20} color={COLORS.accent} />
              <View style={styles.perkTextGroup}>
                <Text style={styles.perkTitle}>Complimentary 30-Day Returns</Text>
                <Text style={styles.perkSub}>Hassle-free return labels included with package.</Text>
              </View>
            </View>
          </View>

          {/* Customer Reviews */}
          <View style={styles.section}>
            <View style={styles.reviewHeaderRow}>
              <Text style={styles.sectionTitle}>Customer Reviews ({product.reviews.length})</Text>
              <Text style={styles.reviewScore}>
                ★ {product.rating.toFixed(1)} / 5.0
              </Text>
            </View>

            {product.reviews.length === 0 ? (
              <Text style={styles.noReviewsText}>
                No verified reviews yet. Be the first to share your experience!
              </Text>
            ) : (
              product.reviews.map((rev) => (
                <View key={rev.id} style={styles.reviewCard}>
                  <View style={styles.reviewTop}>
                    <Text style={styles.reviewerName}>{rev.userName}</Text>
                    <Text style={styles.reviewDate}>{rev.date}</Text>
                  </View>
                  <View style={styles.reviewStars}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Ionicons
                        key={s}
                        name={s <= rev.rating ? 'star' : 'star-outline'}
                        size={13}
                        color={COLORS.gold}
                      />
                    ))}
                    {rev.verifiedPurchase && (
                      <Text style={styles.verifiedBadge}>✓ Verified Buyer</Text>
                    )}
                  </View>
                  <Text style={styles.reviewComment}>{rev.comment}</Text>
                </View>
              ))
            )}
          </View>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>You May Also Like</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.relatedScroll}
              >
                {relatedProducts.map((p) => (
                  <ProductHorizontalCard key={p.id} product={p} cardWidth={150} />
                ))}
              </ScrollView>
            </View>
          )}

          <View style={{ height: 110 }} />
        </View>
      </ScrollView>

      {/* Floating Bottom Sticky Action Bar */}
      <View style={styles.bottomBar}>
        {addedSuccess && (
          <View style={styles.toastSuccess}>
            <Ionicons name="checkmark-circle" size={16} color={COLORS.secondary} />
            <Text style={styles.toastSuccessText}>Added to your shopping bag!</Text>
          </View>
        )}

        <View style={styles.buttonActionRow}>
          <Button
            title="Add to Cart"
            variant="outline"
            size="lg"
            onPress={handleAddToCart}
            icon={<Ionicons name="bag-add-outline" size={18} color={COLORS.primary} />}
            style={styles.cartBtn}
          />
          <Button
            title="Buy Now"
            variant="primary"
            size="lg"
            onPress={handleBuyNow}
            icon={<Ionicons name="flash-outline" size={18} color={COLORS.secondary} />}
            style={styles.buyBtn}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.card,
  },
  topNav: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    zIndex: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
  },
  navIconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.medium,
  },
  topNavActions: {
    flexDirection: 'row',
    gap: 10,
  },
  scrollBody: {
    paddingBottom: 40,
  },
  galleryContainer: {
    width,
    height: 420,
    position: 'relative',
    backgroundColor: COLORS.surfaceHighlight,
  },
  imageSlide: {
    width,
    height: 420,
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  dotsRow: {
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  activeDot: {
    width: 20,
    backgroundColor: COLORS.primary,
  },
  infoSheet: {
    backgroundColor: COLORS.card,
    borderTopLeftRadius: RADIUS.xl,
    borderTopRightRadius: RADIUS.xl,
    marginTop: -20,
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.xl,
  },
  brandRatingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  brand: {
    fontSize: 12,
    ...FONTS.bold,
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingVal: {
    fontSize: 13,
    ...FONTS.bold,
    color: COLORS.text,
  },
  ratingCount: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  productName: {
    fontSize: 22,
    ...FONTS.bold,
    color: COLORS.text,
    lineHeight: 28,
    marginBottom: SPACING.md,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: SPACING.lg,
    flexWrap: 'wrap',
  },
  price: {
    fontSize: 24,
    ...FONTS.extraBold,
    color: COLORS.primary,
  },
  originalPrice: {
    fontSize: 15,
    color: COLORS.textMuted,
    textDecorationLine: 'line-through',
  },
  stockBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
    gap: 6,
  },
  stockIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.success,
  },
  stockText: {
    fontSize: 12,
    ...FONTS.medium,
    color: COLORS.success,
  },
  section: {
    paddingVertical: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  sectionLabel: {
    fontSize: 13,
    ...FONTS.semiBold,
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  selectedVariantName: {
    color: COLORS.textSecondary,
    ...FONTS.regular,
  },
  colorRow: {
    flexDirection: 'row',
    gap: 12,
  },
  colorRing: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 2,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedColorRing: {
    borderColor: COLORS.primary,
  },
  colorDot: {
    width: 26,
    height: 26,
    borderRadius: 13,
  },
  sizeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sizeGuideLink: {
    fontSize: 12,
    ...FONTS.semiBold,
    color: COLORS.accent,
  },
  sizesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 6,
  },
  sizePill: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    minWidth: 48,
    alignItems: 'center',
  },
  selectedSizePill: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  sizeText: {
    fontSize: 13,
    ...FONTS.medium,
    color: COLORS.text,
  },
  selectedSizeText: {
    color: COLORS.secondary,
    ...FONTS.semiBold,
  },
  qtyControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.round,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 16,
  },
  qtyBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyVal: {
    fontSize: 16,
    ...FONTS.bold,
    color: COLORS.text,
  },
  sectionTitle: {
    fontSize: 16,
    ...FONTS.bold,
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  descriptionText: {
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.textSecondary,
    ...FONTS.regular,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  featureText: {
    fontSize: 13,
    color: COLORS.text,
    ...FONTS.regular,
  },
  perksCard: {
    backgroundColor: COLORS.surfaceHighlight,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginVertical: SPACING.md,
  },
  perkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  perkTextGroup: {
    flex: 1,
  },
  perkTitle: {
    fontSize: 13,
    ...FONTS.bold,
    color: COLORS.text,
  },
  perkSub: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  perkDivider: {
    height: 1,
    backgroundColor: COLORS.borderLight,
    marginVertical: 10,
  },
  reviewHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  reviewScore: {
    fontSize: 13,
    ...FONTS.bold,
    color: COLORS.gold,
  },
  noReviewsText: {
    fontSize: 13,
    color: COLORS.textMuted,
    fontStyle: 'italic',
  },
  reviewCard: {
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: 10,
  },
  reviewTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  reviewerName: {
    fontSize: 13,
    ...FONTS.bold,
    color: COLORS.text,
  },
  reviewDate: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
  reviewStars: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginBottom: 6,
  },
  verifiedBadge: {
    fontSize: 10,
    color: COLORS.success,
    ...FONTS.semiBold,
    marginLeft: 6,
  },
  reviewComment: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  relatedScroll: {
    paddingVertical: SPACING.sm,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.card,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm + 4,
    paddingBottom: SPACING.lg,
    ...SHADOWS.elevated,
  },
  toastSuccess: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.success,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.round,
    alignSelf: 'center',
    marginBottom: 8,
    gap: 6,
  },
  toastSuccessText: {
    color: COLORS.secondary,
    fontSize: 12,
    ...FONTS.bold,
  },
  buttonActionRow: {
    flexDirection: 'row',
    gap: 12,
  },
  cartBtn: {
    flex: 1,
  },
  buyBtn: {
    flex: 1,
  },
});
