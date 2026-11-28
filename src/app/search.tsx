import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  FlatList,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS, SPACING } from '../constants/theme';
import { INITIAL_PRODUCTS } from '../data/mockData';
import { CATEGORIES } from '../constants/categories';
import { storage } from '../services/storage';
import { ProductCard } from '../components/product/ProductCard';
import { EmptyState } from '../components/common/EmptyState';
import { Product } from '../types';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - SPACING.lg * 2 - SPACING.md) / 2;
const RECENT_SEARCHES_KEY = '@nova_recent_searches';

const POPULAR_SEARCHES = [
  'Cashmere Coat',
  'Automatic Watches',
  'Silk Slip Dress',
  'Carbon Sneakers',
  'Wireless Headphones',
  'Titanium Sunglasses',
  'Leather Tote',
  'Botanical Face Oil',
];

export default function SearchScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  useEffect(() => {
    loadRecentSearches();
  }, []);

  const loadRecentSearches = async () => {
    const saved = await storage.get<string[]>(RECENT_SEARCHES_KEY, [
      'Hoodie',
      'Loafers',
      'Table Lamp',
    ]);
    setRecentSearches(saved);
  };

  const saveSearchTerm = async (term: string) => {
    const trimmed = term.trim();
    if (!trimmed) return;
    const filtered = recentSearches.filter((s) => s.toLowerCase() !== trimmed.toLowerCase());
    const updated = [trimmed, ...filtered].slice(0, 8);
    setRecentSearches(updated);
    await storage.set(RECENT_SEARCHES_KEY, updated);
  };

  const handleClearHistory = async () => {
    setRecentSearches([]);
    await storage.set(RECENT_SEARCHES_KEY, []);
  };

  const handleRemoveItem = async (termToRemove: string) => {
    const updated = recentSearches.filter((s) => s !== termToRemove);
    setRecentSearches(updated);
    await storage.set(RECENT_SEARCHES_KEY, updated);
  };

  // Instant matching logic
  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    return INITIAL_PRODUCTS.filter((product: Product) => {
      const matchName = product.name.toLowerCase().includes(q);
      const matchBrand = product.brand.toLowerCase().includes(q);
      const matchDesc = product.description.toLowerCase().includes(q);
      const categoryObj = CATEGORIES.find((c) => c.id === product.category);
      const matchCategory = categoryObj?.name.toLowerCase().includes(q) || false;
      return matchName || matchBrand || matchDesc || matchCategory;
    });
  }, [query]);

  // Dynamic suggestions
  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || q.length < 2) return [];

    const matchedNames = INITIAL_PRODUCTS.filter((p: Product) =>
      p.name.toLowerCase().includes(q)
    ).map((p: Product) => p.name);
    const matchedBrands = INITIAL_PRODUCTS.filter((p: Product) =>
      p.brand.toLowerCase().includes(q)
    ).map((p: Product) => p.brand);
    const set = Array.from(new Set([...matchedNames, ...matchedBrands]));
    return set.slice(0, 5);
  }, [query]);

  return (
    <SafeAreaView style={styles.container}>
      {/* Search Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.back()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>

        <View style={styles.inputContainer}>
          <Ionicons name="search-outline" size={20} color={COLORS.textSecondary} />
          <TextInput
            style={styles.input}
            placeholder="Search products, brands, categories..."
            placeholderTextColor={COLORS.textMuted}
            value={query}
            onChangeText={setQuery}
            autoFocus
            returnKeyType="search"
            onSubmitEditing={() => saveSearchTerm(query)}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={18} color={COLORS.textMuted} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* When query is empty: show Recent Searches & Popular Searches */}
      {query.trim().length === 0 ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.exploreContent}
        >
          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Recent Searches</Text>
                <TouchableOpacity onPress={handleClearHistory}>
                  <Text style={styles.clearText}>Clear History</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.recentList}>
                {recentSearches.map((item, idx) => (
                  <TouchableOpacity
                    key={idx}
                    style={styles.recentRow}
                    onPress={() => {
                      setQuery(item);
                      saveSearchTerm(item);
                    }}
                  >
                    <View style={styles.recentLeft}>
                      <Ionicons name="time-outline" size={18} color={COLORS.textMuted} />
                      <Text style={styles.recentLabel}>{item}</Text>
                    </View>
                    <TouchableOpacity
                      onPress={() => handleRemoveItem(item)}
                      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    >
                      <Ionicons name="close" size={16} color={COLORS.textMuted} />
                    </TouchableOpacity>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Popular Searches */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Popular Trending Searches</Text>
            <View style={styles.chipsRow}>
              {POPULAR_SEARCHES.map((item, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={styles.popularChip}
                  onPress={() => {
                    setQuery(item);
                    saveSearchTerm(item);
                  }}
                  activeOpacity={0.7}
                >
                  <Ionicons name="trending-up" size={14} color={COLORS.accent} />
                  <Text style={styles.popularChipText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>
      ) : (
        /* Results or suggestions */
        <View style={styles.resultsContainer}>
          {/* Quick Suggestions list */}
          {suggestions.length > 0 && searchResults.length > 0 && (
            <View style={styles.suggestionsContainer}>
              {suggestions.map((sug, i) => (
                <TouchableOpacity
                  key={i}
                  style={styles.suggestionItem}
                  onPress={() => {
                    setQuery(sug);
                    saveSearchTerm(sug);
                  }}
                >
                  <Ionicons name="search-outline" size={16} color={COLORS.textMuted} />
                  <Text style={styles.suggestionText}>{sug}</Text>
                  <Ionicons name="arrow-up-outline" size={14} color={COLORS.textMuted} />
                </TouchableOpacity>
              ))}
            </View>
          )}

          <View style={styles.resultsBar}>
            <Text style={styles.resultsCount}>
              Found <Text style={styles.countBold}>{searchResults.length}</Text> results for "
              {query}"
            </Text>
          </View>

          {searchResults.length === 0 ? (
            <EmptyState
              iconName="search-outline"
              title="No Products Found"
              description={`We couldn't find any products matching "${query}". Check your spelling or try different keywords.`}
              buttonTitle="Explore All Items"
              onButtonPress={() => router.push('/(tabs)/explore')}
              style={{ flex: 1 }}
            />
          ) : (
            <FlatList
              data={searchResults}
              keyExtractor={(item) => item.id}
              numColumns={2}
              contentContainerStyle={styles.gridContent}
              columnWrapperStyle={styles.columnWrapper}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => <ProductCard product={item} cardWidth={CARD_WIDTH} />}
            />
          )}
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
  backBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.round,
    paddingHorizontal: SPACING.md,
    height: 44,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 8,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
    ...FONTS.regular,
  },
  exploreContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm + 2,
  },
  sectionTitle: {
    fontSize: 14,
    ...FONTS.bold,
    color: COLORS.text,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  clearText: {
    fontSize: 12,
    color: COLORS.danger,
    ...FONTS.semiBold,
  },
  recentList: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    overflow: 'hidden',
  },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  recentLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  recentLabel: {
    fontSize: 14,
    color: COLORS.text,
    ...FONTS.regular,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: SPACING.sm,
  },
  popularChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADIUS.round,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 6,
  },
  popularChipText: {
    fontSize: 13,
    color: COLORS.text,
    ...FONTS.medium,
  },
  resultsContainer: {
    flex: 1,
  },
  suggestionsContainer: {
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
    paddingVertical: 10,
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  suggestionText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.text,
  },
  resultsBar: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  resultsCount: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  countBold: {
    ...FONTS.bold,
    color: COLORS.text,
  },
  gridContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
});
