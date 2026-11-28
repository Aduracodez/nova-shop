import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import { useAuth } from '../context/AuthContext';
import { storage } from '../services/storage';

const { width } = Dimensions.get('window');

export default function SplashScreen() {
  const router = useRouter();
  const { user, isGuest, isLoading } = useAuth();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.92)).current;
  const lineAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Elegant intro animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.timing(lineAnim, {
        toValue: 1,
        duration: 1000,
        delay: 300,
        useNativeDriver: false,
      }),
    ]).start();

    // Check onboarding and session status
    const timer = setTimeout(async () => {
      const hasSeenOnboarding = await storage.get<boolean>('@nova_seen_onboarding', false);

      if (!hasSeenOnboarding) {
        router.replace('/onboarding');
      } else if (user || isGuest) {
        router.replace('/(tabs)');
      } else {
        router.replace('/auth/login');
      }
    }, 2200);

    return () => clearTimeout(timer);
  }, [user, isGuest, isLoading]);

  const lineWidth = lineAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 120],
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {/* Brand Monogram Icon */}
        <View style={styles.monogramBox}>
          <Text style={styles.monogramLetter}>N</Text>
        </View>

        <Text style={styles.brandTitle}>NOVA SHOP</Text>
        <Text style={styles.brandSubtitle}>ATELIER & CONTEMPORARY LUXURY</Text>

        <Animated.View style={[styles.accentLine, { width: lineWidth }]} />
      </Animated.View>

      <View style={styles.footer}>
        <ActivityIndicator size="small" color={COLORS.accent} />
        <Text style={styles.cityLine}>PARIS • NEW YORK • TOKYO • LONDON</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xl,
  },
  content: {
    alignItems: 'center',
  },
  monogramBox: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.lg,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  monogramLetter: {
    fontSize: 40,
    ...FONTS.extraBold,
    color: COLORS.primary,
    letterSpacing: -1,
  },
  brandTitle: {
    fontSize: 32,
    ...FONTS.extraBold,
    color: COLORS.secondary,
    letterSpacing: 4,
    marginBottom: 6,
  },
  brandSubtitle: {
    fontSize: 10,
    ...FONTS.semiBold,
    color: 'rgba(255, 255, 255, 0.65)',
    letterSpacing: 2.2,
    marginBottom: SPACING.lg,
  },
  accentLine: {
    height: 3,
    backgroundColor: COLORS.accent,
    borderRadius: 2,
  },
  footer: {
    position: 'absolute',
    bottom: 50,
    alignItems: 'center',
    gap: 12,
  },
  cityLine: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.45)',
    ...FONTS.semiBold,
    letterSpacing: 2,
  },
});
