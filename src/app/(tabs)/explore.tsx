import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { CATEGORIES } from '../../constants/categories';
import { INITIAL_PRODUCTS } from '../../data/mockData';
import { ProductCard } from '../../components/product/ProductCard';
import { CategoryPill } from '../../components/product/CategoryPill';
import { FilterModal, FilterState } from '../../components/product/FilterModal';
import { EmptyState } from '../../components/common/EmptyState';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - SPACING.lg * 2 - SPACING.md) / 2;

export default function ExploreScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ category?: string }>();

  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(params.category);
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    categoryId: params.category,
    sortBy: 'popularity',
    inStockOnly: false,
    onlyDiscounted: false,
  });

  // Extract distinct brand list
  const availableBrands = useMemo(() => {
    return Array.from(new Set(INITIAL_PRODUCTS.map((p) => p.brand)));
  }, []);

  // Filter and Sort calculation
  const filteredProducts = useMemo(() => {
    let result = [...INITIAL_PRODUCTS];

    const activeCategory = selectedCategory || filters.categoryId;
    if (activeCategory) {
      result = result.filter((p) => p.category === activeCategory);
    }

    if (filters.brand) {
      result = result.filter((p) => p.brand === filters.brand);
    }

    if (filters.minPrice !== undefined) {
      result = result.filter((p) => p.price >= (filters.minPrice ?? 0));
    }
    if (filters.maxPrice !== undefined) {
      result = result.filter((p) => p.price <= (filters.maxPrice ?? Infinity));
    }

    if (filters.minRating) {
      result = result.filter((p) => p.rating >= filters.minRating!);
    }

    if (filters.onlyDiscounted) {
      result = result.filter((p) => Boolean(p.discountPercent && p.discountPercent > 0));
    }

    if (filters.inStockOnly) {
      result = result.filter((p) => p.inStock);
    }

    // Sorting
    switch (filters.sortBy) {
      case 'newest':
        result.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
        break;
      case 'price_low_high':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price_high_low':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'best_rated':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'popularity':
      default:
        result.sort((a, b) => b.ratingCount - a.ratingCount);
        break;
    }

    return result;
  }, [selectedCategory, filters]);

  const handleSelectCategory = (catId?: string) => {
    const newCat = selectedCategory === catId ? undefined : catId;
    setSelectedCategory(newCat);
    setFilters((prev) => ({ ...prev, categoryId: newCat }));
  };

  const handleClearFilters = () => {
    setSelectedCategory(undefined);
    setFilters({
      sortBy: 'popularity',
      inStockOnly: false,
      onlyDiscounted: false,
    });
  };

  const activeFiltersCount = [
    selectedCategory,
    filters.brand,
    filters.minPrice !== undefined,
    filters.minRating,
    filters.onlyDiscounted,
    filters.inStockOnly,
    filters.sortBy !== 'popularity',
  ].filter(Boolean).length;

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Search Bar & Filter Button */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.searchBar}
          onPress={() => router.push('/search')}
          activeOpacity={0.85}
        >
          <Ionicons name="search-outline" size={18} color={COLORS.textSecondary} />
          <Text style={styles.searchPlaceholder}>Search brands, items...</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterBtn, activeFiltersCount > 0 && styles.filterBtnActive]}
          onPress={() => setFilterModalVisible(true)}
          activeOpacity={0.8}
        >
          <Ionicons
            name="options-outline"
            size={20}
            color={activeFiltersCount > 0 ? COLORS.secondary : COLORS.text}
          />
          {activeFiltersCount > 0 && (
            <View style={styles.filterBadge}>
              <Text style={styles.filterBadgeText}>{activeFiltersCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Categories Horizontal Bar */}
      <View style={styles.categoriesSection}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryPillsScroll}
        >
          <TouchableOpacity
            style={[
              styles.allCategoryPill,
              !selectedCategory && styles.selectedAllCategoryPill,
            ]}
            onPress={() => handleSelectCategory(undefined)}
          >
            <Text
              style={[
                styles.allCategoryText,
                !selectedCategory && styles.selectedAllCategoryText,
              ]}
            >
              All Items
            </Text>
          </TouchableOpacity>

          {CATEGORIES.map((cat) => (
            <CategoryPill
              key={cat.id}
              category={cat}
              isSelected={selectedCategory === cat.id}
              onPress={() => handleSelectCategory(cat.id)}
            />
          ))}
        </ScrollView>
      </View>

      {/* Subheader: Item count & active filter chips */}
      <View style={styles.resultsInfoRow}>
        <Text style={styles.resultsCount}>
          <Text style={styles.countBold}>{filteredProducts.length}</Text> pieces found
        </Text>

        {activeFiltersCount > 0 && (
          <TouchableOpacity onPress={handleClearFilters}>
            <Text style={styles.clearAllText}>Clear filters</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <EmptyState
          iconName="search-outline"
          title="No Products Match"
          description="Try broadening your filter criteria or searching in another department."
          buttonTitle="Reset Filters"
          onButtonPress={handleClearFilters}
          style={{ flex: 1 }}
        />
      ) : (
        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.gridContent}
          columnWrapperStyle={styles.columnWrapper}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => <ProductCard product={item} cardWidth={CARD_WIDTH} />}
        />
      )}

      {/* Filter Modal */}
      <FilterModal
        visible={filterModalVisible}
        onClose={() => setFilterModalVisible(false)}
        filters={filters}
        onApply={(updated) => {
          setFilters(updated);
          setSelectedCategory(updated.categoryId);
        }}
        brands={availableBrands}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    backgroundColor: COLORS.card,
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    height: 44,
    borderRadius: RADIUS.round,
    paddingHorizontal: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchPlaceholder: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginLeft: 6,
    ...FONTS.regular,
  },
  filterBtn: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    position: 'relative',
  },
  filterBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: COLORS.accent,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterBadgeText: {
    color: COLORS.secondary,
    fontSize: 10,
    ...FONTS.bold,
  },
  categoriesSection: {
    backgroundColor: COLORS.card,
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  categoryPillsScroll: {
    paddingHorizontal: SPACING.lg,
  },
  allCategoryPill: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: RADIUS.round,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginRight: SPACING.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedAllCategoryPill: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  allCategoryText: {
    fontSize: 13,
    ...FONTS.medium,
    color: COLORS.text,
  },
  selectedAllCategoryText: {
    color: COLORS.secondary,
    ...FONTS.semiBold,
  },
  resultsInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  resultsCount: {
    fontSize: 13,
    color: COLORS.textSecondary,
    ...FONTS.regular,
  },
  countBold: {
    ...FONTS.bold,
    color: COLORS.text,
  },
  clearAllText: {
    fontSize: 12,
    ...FONTS.semiBold,
    color: COLORS.accent,
  },
  gridContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
});
