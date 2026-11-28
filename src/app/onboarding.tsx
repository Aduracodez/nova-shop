import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { COLORS, FONTS, RADIUS, SPACING } from '../constants/theme';
import { storage } from '../services/storage';
import { Button } from '../components/common/Button';

const { width, height } = Dimensions.get('window');

interface OnboardingSlide {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  image: string;
}

const ONBOARDING_SLIDES: OnboardingSlide[] = [
  {
    id: '1',
    number: '01',
    title: 'Discover products you love.',
    subtitle:
      'Explore an exquisite curation of luxury fashion, high-performance electronics, and timeless lifestyle essentials.',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000&auto=format&fit=crop&q=80',
  },
  {
    id: '2',
    number: '02',
    title: 'Shop premium products at great prices.',
    subtitle:
      'Direct partnerships with premier ateliers deliver bespoke craftsmanship and uncompromised quality with exclusive member savings.',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1000&auto=format&fit=crop&q=80',
  },
  {
    id: '3',
    number: '03',
    title: 'Enjoy a convenient and secure shopping experience.',
    subtitle:
      'Complimentary express global delivery, bank-grade encrypted checkout, and a seamless 30-day concierge returns process.',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1000&auto=format&fit=crop&q=80',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const slide = Math.round(e.nativeEvent.contentOffset.x / width);
    if (slide !== currentIndex && slide >= 0 && slide < ONBOARDING_SLIDES.length) {
      setCurrentIndex(slide);
    }
  };

  const completeOnboarding = async () => {
    await storage.set('@nova_seen_onboarding', true);
    router.replace('/auth/login');
  };

  const handleNext = () => {
    if (currentIndex < ONBOARDING_SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      completeOnboarding();
    }
  };

  const handleSkip = () => {
    completeOnboarding();
  };

  return (
    <View style={styles.container}>
      {/* Background Image Carousel */}
      <FlatList
        ref={flatListRef}
        data={ONBOARDING_SLIDES}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <Image
              source={{ uri: item.image }}
              style={styles.backgroundImage}
              contentFit="cover"
            />
            <View style={styles.gradientOverlay} />
          </View>
        )}
      />

      {/* Top Header Bar */}
      <SafeAreaView style={styles.headerBar}>
        <View style={styles.headerInner}>
          <Text style={styles.logoText}>NOVA</Text>
          <TouchableOpacity
            onPress={handleSkip}
            style={styles.skipButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* Bottom Content Sheet */}
      <SafeAreaView style={styles.bottomArea}>
        <View style={styles.cardSheet}>
          {/* Slide index & indicator */}
          <View style={styles.indicatorRow}>
            <View style={styles.dots}>
              {ONBOARDING_SLIDES.map((_, i) => (
                <View
                  key={i}
                  style={[
                    styles.dot,
                    currentIndex === i && styles.activeDot,
                  ]}
                />
              ))}
            </View>
            <Text style={styles.stepCounter}>
              {ONBOARDING_SLIDES[currentIndex].number} / 03
            </Text>
          </View>

          {/* Texts */}
          <Text style={styles.title}>{ONBOARDING_SLIDES[currentIndex].title}</Text>
          <Text style={styles.subtitle}>{ONBOARDING_SLIDES[currentIndex].subtitle}</Text>

          {/* Action Button */}
          <View style={styles.buttonRow}>
            {currentIndex === ONBOARDING_SLIDES.length - 1 ? (
              <Button
                title="Get Started"
                onPress={handleNext}
                size="lg"
                style={styles.primaryBtn}
              />
            ) : (
              <Button
                title="Continue"
                onPress={handleNext}
                size="lg"
                style={styles.primaryBtn}
              />
            )}
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  slide: {
    width,
    height,
    position: 'relative',
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
  },
  gradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(17, 17, 17, 0.45)',
  },
  headerBar: {
    position: 'absolute',
    top: 10,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  headerInner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
    paddingTop: 10,
  },
  logoText: {
    fontSize: 20,
    ...FONTS.extraBold,
    color: COLORS.secondary,
    letterSpacing: 2,
  },
  skipButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: RADIUS.round,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  skipText: {
    fontSize: 13,
    ...FONTS.semiBold,
    color: COLORS.secondary,
  },
  bottomArea: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  cardSheet: {
    backgroundColor: COLORS.card,
    borderTopLeftRadius: RADIUS.xl * 1.5,
    borderTopRightRadius: RADIUS.xl * 1.5,
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.xl,
  },
  indicatorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  dots: {
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.border,
  },
  activeDot: {
    width: 24,
    backgroundColor: COLORS.primary,
  },
  stepCounter: {
    fontSize: 12,
    ...FONTS.semiBold,
    color: COLORS.textMuted,
  },
  title: {
    fontSize: 24,
    ...FONTS.bold,
    color: COLORS.text,
    letterSpacing: -0.5,
    lineHeight: 30,
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: 14,
    ...FONTS.regular,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: SPACING.xl,
  },
  buttonRow: {
    width: '100%',
  },
  primaryBtn: {
    width: '100%',
  },
});
