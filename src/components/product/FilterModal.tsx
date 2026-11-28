import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS, SPACING } from '../../constants/theme';
import { CATEGORIES } from '../../constants/categories';
import { Button } from '../common/Button';

export interface FilterState {
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  brand?: string;
  minRating?: number;
  onlyDiscounted?: boolean;
  inStockOnly?: boolean;
  sortBy: 'popularity' | 'newest' | 'price_low_high' | 'price_high_low' | 'best_rated';
}

interface FilterModalProps {
  visible: boolean;
  onClose: () => void;
  filters: FilterState;
  onApply: (filters: FilterState) => void;
  brands: string[];
}

export const FilterModal: React.FC<FilterModalProps> = ({
  visible,
  onClose,
  filters,
  onApply,
  brands,
}) => {
  const [localFilters, setLocalFilters] = useState<FilterState>(filters);

  const priceRanges = [
    { label: 'All', min: undefined, max: undefined },
    { label: 'Under $50', min: 0, max: 50 },
    { label: '$50 - $150', min: 50, max: 150 },
    { label: '$150 - $300', min: 150, max: 300 },
    { label: '$300+', min: 300, max: undefined },
  ];

  const sortOptions: { label: string; value: FilterState['sortBy'] }[] = [
    { label: 'Popularity', value: 'popularity' },
    { label: 'Newest Arrivals', value: 'newest' },
    { label: 'Price: Low to High', value: 'price_low_high' },
    { label: 'Price: High to Low', value: 'price_high_low' },
    { label: 'Best Rated', value: 'best_rated' },
  ];

  const handleReset = () => {
    setLocalFilters({
      sortBy: 'popularity',
      inStockOnly: false,
      onlyDiscounted: false,
    });
  };

  const handleApply = () => {
    onApply(localFilters);
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <SafeAreaView style={styles.modalSheet}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <Ionicons name="close" size={24} color={COLORS.text} />
            </TouchableOpacity>
            <Text style={styles.title}>Filter & Sort</Text>
            <TouchableOpacity onPress={handleReset}>
              <Text style={styles.resetText}>Reset</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.scrollBody} showsVerticalScrollIndicator={false}>
            {/* Sort By */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Sort By</Text>
              <View style={styles.wrapRow}>
                {sortOptions.map((opt) => {
                  const isSelected = localFilters.sortBy === opt.value;
                  return (
                    <TouchableOpacity
                      key={opt.value}
                      style={[styles.chip, isSelected && styles.selectedChip]}
                      onPress={() => setLocalFilters({ ...localFilters, sortBy: opt.value })}
                    >
                      <Text style={[styles.chipText, isSelected && styles.selectedChipText]}>
                        {opt.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            {/* Price Range */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Price Range</Text>
              <View style={styles.wrapRow}>
                {priceRanges.map((pr, idx) => {
                  const isSelected =
                    localFilters.minPrice === pr.min && localFilters.maxPrice === pr.max;
                  return (
                    <TouchableOpacity
                      key={idx}
                      style={[styles.chip, isSelected && styles.selectedChip]}
                      onPress={() =>
                        setLocalFilters({
                          ...localFilters,
                          minPrice: pr.min,
                          maxPrice: pr.max,
                        })
                      }
                    >
                      <Text style={[styles.chipText, isSelected && styles.selectedChipText]}>
                        {pr.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            {/* Category */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Category</Text>
              <View style={styles.wrapRow}>
                <TouchableOpacity
                  style={[styles.chip, !localFilters.categoryId && styles.selectedChip]}
                  onPress={() => setLocalFilters({ ...localFilters, categoryId: undefined })}
                >
                  <Text style={[styles.chipText, !localFilters.categoryId && styles.selectedChipText]}>
                    All Categories
                  </Text>
                </TouchableOpacity>
                {CATEGORIES.map((cat) => {
                  const isSelected = localFilters.categoryId === cat.id;
                  return (
                    <TouchableOpacity
                      key={cat.id}
                      style={[styles.chip, isSelected && styles.selectedChip]}
                      onPress={() =>
                        setLocalFilters({
                          ...localFilters,
                          categoryId: isSelected ? undefined : cat.id,
                        })
                      }
                    >
                      <Text style={[styles.chipText, isSelected && styles.selectedChipText]}>
                        {cat.name}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            {/* Brand */}
            {brands.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Brand</Text>
                <View style={styles.wrapRow}>
                  <TouchableOpacity
                    style={[styles.chip, !localFilters.brand && styles.selectedChip]}
                    onPress={() => setLocalFilters({ ...localFilters, brand: undefined })}
                  >
                    <Text style={[styles.chipText, !localFilters.brand && styles.selectedChipText]}>
                      All Brands
                    </Text>
                  </TouchableOpacity>
                  {brands.map((b) => {
                    const isSelected = localFilters.brand === b;
                    return (
                      <TouchableOpacity
                        key={b}
                        style={[styles.chip, isSelected && styles.selectedChip]}
                        onPress={() =>
                          setLocalFilters({
                            ...localFilters,
                            brand: isSelected ? undefined : b,
                          })
                        }
                      >
                        <Text style={[styles.chipText, isSelected && styles.selectedChipText]}>
                          {b}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            )}

            {/* Rating */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Minimum Rating</Text>
              <View style={styles.wrapRow}>
                {[4, 4.5, 4.8].map((star) => {
                  const isSelected = localFilters.minRating === star;
                  return (
                    <TouchableOpacity
                      key={star}
                      style={[styles.chip, isSelected && styles.selectedChip]}
                      onPress={() =>
                        setLocalFilters({
                          ...localFilters,
                          minRating: isSelected ? undefined : star,
                        })
                      }
                    >
                      <Ionicons
                        name="star"
                        size={14}
                        color={isSelected ? COLORS.secondary : COLORS.gold}
                        style={{ marginRight: 4 }}
                      />
                      <Text style={[styles.chipText, isSelected && styles.selectedChipText]}>
                        {star}+ Stars
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            {/* Toggles */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Preferences</Text>
              <TouchableOpacity
                style={styles.toggleRow}
                onPress={() =>
                  setLocalFilters({
                    ...localFilters,
                    onlyDiscounted: !localFilters.onlyDiscounted,
                  })
                }
              >
                <Text style={styles.toggleLabel}>Discounts & Deals only</Text>
                <Ionicons
                  name={localFilters.onlyDiscounted ? 'checkbox' : 'square-outline'}
                  size={22}
                  color={localFilters.onlyDiscounted ? COLORS.accent : COLORS.textMuted}
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.toggleRow}
                onPress={() =>
                  setLocalFilters({
                    ...localFilters,
                    inStockOnly: !localFilters.inStockOnly,
                  })
                }
              >
                <Text style={styles.toggleLabel}>In-stock items only</Text>
                <Ionicons
                  name={localFilters.inStockOnly ? 'checkbox' : 'square-outline'}
                  size={22}
                  color={localFilters.inStockOnly ? COLORS.accent : COLORS.textMuted}
                />
              </TouchableOpacity>
            </View>
          </ScrollView>

          {/* Footer Action */}
          <View style={styles.footer}>
            <Button title="Apply Filters" onPress={handleApply} size="lg" />
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: COLORS.card,
    borderTopLeftRadius: RADIUS.xl,
    borderTopRightRadius: RADIUS.xl,
    maxHeight: '85%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  title: {
    fontSize: 17,
    ...FONTS.bold,
    color: COLORS.text,
  },
  resetText: {
    fontSize: 14,
    ...FONTS.semiBold,
    color: COLORS.accent,
  },
  scrollBody: {
    paddingHorizontal: SPACING.xl,
  },
  section: {
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  sectionTitle: {
    fontSize: 14,
    ...FONTS.bold,
    color: COLORS.text,
    marginBottom: SPACING.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  wrapRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADIUS.round,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  selectedChip: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: 13,
    ...FONTS.medium,
    color: COLORS.text,
  },
  selectedChipText: {
    color: COLORS.secondary,
    ...FONTS.semiBold,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.sm + 2,
  },
  toggleLabel: {
    fontSize: 14,
    ...FONTS.medium,
    color: COLORS.text,
  },
  footer: {
    padding: SPACING.xl,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
});
