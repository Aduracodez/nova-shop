import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, FONTS, SPACING } from '../../constants/theme';
import { useWishlist } from '../../context/WishlistContext';
import { ProductCard } from '../../components/product/ProductCard';
import { EmptyState } from '../../components/common/EmptyState';
import { Header } from '../../components/common/Header';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - SPACING.lg * 2 - SPACING.md) / 2;

export default function WishlistScreen() {
  const router = useRouter();
  const { wishlist, wishlistCount } = useWishlist();

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Saved Wishlist" showBack={false} showCart showSearch />

      <View style={styles.countBar}>
        <Text style={styles.countText}>
          {wishlistCount} {wishlistCount === 1 ? 'item' : 'items'} saved
        </Text>
      </View>

      {wishlist.length === 0 ? (
        <EmptyState
          iconName="heart-outline"
          title="Your Wishlist is Empty"
          description="Save pieces you love by tapping the heart icon on any product card."
          buttonTitle="Explore Collections"
          onButtonPress={() => router.push('/(tabs)/explore')}
          style={{ flex: 1 }}
        />
      ) : (
        <FlatList
          data={wishlist}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={styles.columnWrapper}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => <ProductCard product={item} cardWidth={CARD_WIDTH} />}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  countBar: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm + 2,
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  countText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    ...FONTS.medium,
  },
  listContent: {
    padding: SPACING.lg,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
});
