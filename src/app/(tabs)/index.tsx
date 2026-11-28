import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { CATEGORIES } from '../../constants/categories';
import { INITIAL_PRODUCTS } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { HeroBanner } from '../../components/home/HeroBanner';
import { SectionHeader } from '../../components/home/SectionHeader';
import { ProductCard } from '../../components/product/ProductCard';
import { ProductHorizontalCard } from '../../components/product/ProductHorizontalCard';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { unreadCount } = useNotifications();

  // Product slices for homepage sections
  const trendingProducts = INITIAL_PRODUCTS.filter((p) => p.isTrending);
  const bestSellers = INITIAL_PRODUCTS.filter((p) => p.isBestSeller);
  const newArrivals = INITIAL_PRODUCTS.filter((p) => p.isNewArrival);
  const recommended = INITIAL_PRODUCTS.filter((p) => p.isRecommended);
  const discounted = INITIAL_PRODUCTS.filter((p) => p.discountPercent && p.discountPercent > 0);
  const recentlyViewed = [INITIAL_PRODUCTS[0], INITIAL_PRODUCTS[3], INITIAL_PRODUCTS[6], INITIAL_PRODUCTS[8]];

  const handleCategoryPress = (categoryId: string) => {
    router.push({
      pathname: '/(tabs)/explore',
      params: { category: categoryId },
    });
  };

  const handleSeeAll = (category?: string) => {
    if (category) {
      router.push({
        pathname: '/(tabs)/explore',
        params: { category },
      });
    } else {
      router.push('/(tabs)/explore');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top App Bar */}
      <View style={styles.topBar}>
        <View style={styles.userInfo}>
          <Text style={styles.greeting}>
            {user ? `Hello, ${user.fullName.split(' ')[0]}` : 'Welcome to'}
          </Text>
          <Text style={styles.brandTitle}>NOVA SHOP</Text>
        </View>

        <View style={styles.topActions}>
          <TouchableOpacity
            style={styles.iconCircle}
            onPress={() => router.push('/notifications')}
            activeOpacity={0.8}
          >
            <Ionicons name="notifications-outline" size={22} color={COLORS.text} />
            {unreadCount > 0 && (
              <View style={styles.notifBadge}>
                <Text style={styles.notifBadgeText}>
                  {unreadCount > 9 ? '9+' : unreadCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Delivery Location Bar */}
        <TouchableOpacity
          style={styles.locationBar}
          onPress={() => router.push('/addresses')}
          activeOpacity={0.8}
        >
          <Ionicons name="location-outline" size={16} color={COLORS.accent} />
          <Text style={styles.locationLabel}>Deliver to:</Text>
          <Text style={styles.locationValue} numberOfLines={1}>
            15 Admiralty Way, Lekki Phase 1, Lagos
          </Text>
          <Ionicons name="chevron-forward" size={14} color={COLORS.textMuted} />
        </TouchableOpacity>

        {/* Search Input Bar Link */}
        <TouchableOpacity
          style={styles.searchBar}
          onPress={() => router.push('/search')}
          activeOpacity={0.85}
        >
          <Ionicons name="search-outline" size={20} color={COLORS.textSecondary} />
          <Text style={styles.searchPlaceholder}>Search luxury clothing, electronics, shoes...</Text>
          <View style={styles.filterShortcut}>
            <Ionicons name="options-outline" size={16} color={COLORS.secondary} />
          </View>
        </TouchableOpacity>

        {/* Promotional Hero Carousel Banner */}
        <HeroBanner />

        {/* Shop By Category */}
        <SectionHeader
          title="Shop by Category"
          subtitle="Explore our 10 premier departments"
          onSeeAllPress={() => handleSeeAll()}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesScroll}
        >
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={styles.categoryItem}
              onPress={() => handleCategoryPress(cat.id)}
              activeOpacity={0.85}
            >
              <View style={styles.categoryImageWrapper}>
                <Image
                  source={{ uri: cat.image }}
                  style={styles.categoryImage}
                  contentFit="cover"
                />
              </View>
              <Text style={styles.categoryName} numberOfLines={1}>
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Trending Products Horizontal Carousel */}
        <SectionHeader
          title="Trending Now"
          subtitle="The most coveted pieces this season"
          onSeeAllPress={() => handleSeeAll()}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalProductsScroll}
        >
          {trendingProducts.map((product) => (
            <ProductHorizontalCard key={product.id} product={product} cardWidth={165} />
          ))}
        </ScrollView>

        {/* Special Discounts Banner Card */}
        <View style={styles.promoBannerBox}>
          <View style={styles.promoTextBox}>
            <View style={styles.promoPill}>
              <Text style={styles.promoPillText}>LIMITED TIME OFFER</Text>
            </View>
            <Text style={styles.promoTitle}>Special Seasonal Sale</Text>
            <Text style={styles.promoSub}>
              Use code <Text style={styles.promoCodeHighlight}>NOVA20</Text> at checkout for 20%
              off all luxury outerwear and timepieces.
            </Text>
            <TouchableOpacity
              style={styles.promoBtn}
              onPress={() => handleSeeAll()}
              activeOpacity={0.8}
            >
              <Text style={styles.promoBtnText}>Claim Discount</Text>
              <Ionicons name="arrow-forward" size={14} color={COLORS.secondary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Best Sellers (2-Column Grid) */}
        <SectionHeader
          title="Best Sellers"
          subtitle="Client favorites with flawless reviews"
          onSeeAllPress={() => handleSeeAll()}
        />
        <View style={styles.productGrid}>
          {bestSellers.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </View>

        {/* New Arrivals Horizontal Carousel */}
        <SectionHeader
          title="New Arrivals"
          subtitle="Freshly curated contemporary drops"
          onSeeAllPress={() => handleSeeAll()}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalProductsScroll}
        >
          {newArrivals.map((product) => (
            <ProductHorizontalCard key={product.id} product={product} cardWidth={165} />
          ))}
        </ScrollView>

        {/* Recommended For You (2-Column Grid) */}
        <SectionHeader
          title="Recommended For You"
          subtitle="Hand-picked styles matching your tastes"
          onSeeAllPress={() => handleSeeAll()}
        />
        <View style={styles.productGrid}>
          {recommended.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </View>

        {/* Recently Viewed Products */}
        <SectionHeader
          title="Recently Viewed"
          subtitle="Pick up right where you left off"
          onSeeAllPress={() => handleSeeAll()}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalProductsScroll}
        >
          {recentlyViewed.map((product) => (
            <ProductHorizontalCard key={product.id} product={product} cardWidth={150} />
          ))}
        </ScrollView>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm + 2,
    backgroundColor: COLORS.card,
  },
  userInfo: {
    flex: 1,
  },
  greeting: {
    fontSize: 12,
    color: COLORS.textMuted,
    ...FONTS.medium,
  },
  brandTitle: {
    fontSize: 20,
    ...FONTS.extraBold,
    color: COLORS.primary,
    letterSpacing: 1.5,
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notifBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: COLORS.danger,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  notifBadgeText: {
    color: COLORS.secondary,
    fontSize: 9,
    ...FONTS.bold,
  },
  scrollContent: {
    paddingBottom: SPACING.xxl,
  },
  locationBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    paddingHorizontal: SPACING.lg,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
    gap: 6,
  },
  locationLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    ...FONTS.medium,
  },
  locationValue: {
    flex: 1,
    fontSize: 12,
    ...FONTS.semiBold,
    color: COLORS.text,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.md,
    paddingHorizontal: SPACING.md,
    height: 48,
    borderRadius: RADIUS.round,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.soft,
  },
  searchPlaceholder: {
    flex: 1,
    marginLeft: 8,
    fontSize: 13,
    color: COLORS.textMuted,
    ...FONTS.regular,
  },
  filterShortcut: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoriesScroll: {
    paddingHorizontal: SPACING.lg,
    gap: 14,
  },
  categoryItem: {
    alignItems: 'center',
    width: 68,
  },
  categoryImageWrapper: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.surfaceHighlight,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: COLORS.borderLight,
    marginBottom: 6,
    ...SHADOWS.soft,
  },
  categoryImage: {
    width: '100%',
    height: '100%',
  },
  categoryName: {
    fontSize: 11,
    ...FONTS.medium,
    color: COLORS.text,
    textAlign: 'center',
  },
  horizontalProductsScroll: {
    paddingHorizontal: SPACING.lg,
  },
  promoBannerBox: {
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.xl,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    position: 'relative',
    overflow: 'hidden',
  },
  promoTextBox: {
    zIndex: 2,
  },
  promoPill: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.round,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  promoPillText: {
    fontSize: 10,
    ...FONTS.bold,
    color: COLORS.secondary,
    letterSpacing: 0.5,
  },
  promoTitle: {
    fontSize: 18,
    ...FONTS.bold,
    color: COLORS.secondary,
    marginBottom: 4,
  },
  promoSub: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 17,
    marginBottom: 12,
  },
  promoCodeHighlight: {
    color: '#FFD700',
    ...FONTS.bold,
  },
  promoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.accent,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADIUS.round,
    alignSelf: 'flex-start',
    gap: 6,
  },
  promoBtnText: {
    fontSize: 12,
    ...FONTS.bold,
    color: COLORS.secondary,
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
  },
  bottomSpacer: {
    height: 30,
  },
});
