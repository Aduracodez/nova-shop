import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { COLORS, FONTS, RADIUS, SPACING } from '../../constants/theme';
import { Button } from '../common/Button';

const { width } = Dimensions.get('window');
const BANNER_WIDTH = width - SPACING.lg * 2;

export interface PromoSlide {
  id: string;
  tagline: string;
  headline: string;
  subhead: string;
  buttonText: string;
  image: string;
  targetCategory?: string;
}

const HERO_SLIDES: PromoSlide[] = [
  {
    id: 'slide-1',
    tagline: 'WINTER COLLECTION 2026',
    headline: 'Elegance in Every Detail',
    subhead: 'Up to 30% off tailored outerwear and seasonal essentials.',
    buttonText: 'Shop Collection',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000&auto=format&fit=crop&q=80',
    targetCategory: 'women',
  },
  {
    id: 'slide-2',
    tagline: 'AUDIO & TECH',
    headline: 'Sound Beyond Boundaries',
    subhead: 'Studio acoustic precision engineered for everyday audiophiles.',
    buttonText: 'Discover Sound',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=1000&auto=format&fit=crop&q=80',
    targetCategory: 'electronics',
  },
  {
    id: 'slide-3',
    tagline: 'SWISS HOROLOGY',
    headline: 'Timeless Precision',
    subhead: 'Automatic mechanical movements hand-finished to perfection.',
    buttonText: 'Explore Watches',
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=1000&auto=format&fit=crop&q=80',
    targetCategory: 'watches',
  },
];

export const HeroBanner: React.FC = () => {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const slide = Math.round(event.nativeEvent.contentOffset.x / BANNER_WIDTH);
    if (slide !== activeIndex && slide >= 0 && slide < HERO_SLIDES.length) {
      setActiveIndex(slide);
    }
  };

  const handleBannerPress = (targetCategory?: string) => {
    if (targetCategory) {
      router.push({
        pathname: '/(tabs)/explore',
        params: { category: targetCategory },
      });
    } else {
      router.push('/(tabs)/explore');
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        decelerationRate="fast"
        snapToInterval={BANNER_WIDTH + SPACING.md}
        contentContainerStyle={styles.scrollContent}
      >
        {HERO_SLIDES.map((slide) => (
          <TouchableOpacity
            key={slide.id}
            style={styles.bannerCard}
            activeOpacity={0.95}
            onPress={() => handleBannerPress(slide.targetCategory)}
          >
            <Image
              source={{ uri: slide.image }}
              style={styles.bannerImage}
              contentFit="cover"
            />
            <View style={styles.overlay} />

            <View style={styles.textContent}>
              <Text style={styles.tagline}>{slide.tagline}</Text>
              <Text style={styles.headline}>{slide.headline}</Text>
              <Text style={styles.subhead} numberOfLines={2}>
                {slide.subhead}
              </Text>

              <Button
                title={slide.buttonText}
                onPress={() => handleBannerPress(slide.targetCategory)}
                size="sm"
                variant="secondary"
                style={styles.ctaButton}
              />
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Pagination dots */}
      <View style={styles.pagination}>
        {HERO_SLIDES.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, activeIndex === index && styles.activeDot]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: SPACING.md,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.md,
  },
  bannerCard: {
    width: BANNER_WIDTH,
    height: 200,
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: COLORS.primary,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.42)',
  },
  textContent: {
    position: 'absolute',
    left: SPACING.xl,
    right: SPACING.xl,
    bottom: SPACING.lg,
    top: SPACING.lg,
    justifyContent: 'center',
  },
  tagline: {
    fontSize: 10,
    ...FONTS.bold,
    color: COLORS.secondary,
    letterSpacing: 1.5,
    marginBottom: 4,
    opacity: 0.9,
  },
  headline: {
    fontSize: 22,
    ...FONTS.bold,
    color: COLORS.secondary,
    letterSpacing: -0.5,
    lineHeight: 26,
    marginBottom: 6,
  },
  subhead: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.85)',
    ...FONTS.regular,
    lineHeight: 16,
    marginBottom: 12,
    maxWidth: '85%',
  },
  ctaButton: {
    alignSelf: 'flex-start',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.border,
  },
  activeDot: {
    width: 18,
    backgroundColor: COLORS.primary,
  },
});
