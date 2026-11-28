import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS, SPACING } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';

export default function LoginScreen() {
  const router = useRouter();
  const { login, continueWithApple, continueWithGoogle, continueAsGuest, isLoading } = useAuth();

  const [email, setEmail] = useState('alex.mercer@novashop.com');
  const [password, setPassword] = useState('••••••••');
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = async () => {
    setErrorMsg('');
    if (!email.trim() || !password.trim()) {
      setErrorMsg('Please enter both your email and password.');
      return;
    }

    const res = await login(email, password === '••••••••' ? 'secret123' : password);
    if (res.success) {
      router.replace('/(tabs)');
    } else {
      setErrorMsg(res.error || 'Authentication error. Please check your credentials.');
    }
  };

  const handleAppleAuth = async () => {
    setErrorMsg('');
    await continueWithApple();
    router.replace('/(tabs)');
  };

  const handleGoogleAuth = async () => {
    setErrorMsg('');
    await continueWithGoogle();
    router.replace('/(tabs)');
  };

  const handleGuest = () => {
    continueAsGuest();
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Top Brand Header */}
          <View style={styles.brandHeader}>
            <View style={styles.logoBadge}>
              <Text style={styles.logoLetter}>N</Text>
            </View>
            <Text style={styles.welcomeTitle}>Welcome Back</Text>
            <Text style={styles.welcomeSubtitle}>
              Sign in to access your personal curation, saved wishlist, and concierge orders.
            </Text>
          </View>

          {/* Social Sign In Options */}
          <View style={styles.socialSection}>
            <Button
              title="Continue with Apple"
              variant="primary"
              size="lg"
              onPress={handleAppleAuth}
              icon={<Ionicons name="logo-apple" size={20} color={COLORS.secondary} />}
              style={styles.appleBtn}
            />

            <Button
              title="Continue with Google"
              variant="outline"
              size="lg"
              onPress={handleGoogleAuth}
              icon={<Ionicons name="logo-google" size={18} color={COLORS.primary} />}
              style={styles.googleBtn}
            />
          </View>

          {/* Divider */}
          <View style={styles.dividerRow}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>OR SIGN IN WITH EMAIL</Text>
            <View style={styles.divider} />
          </View>

          {/* Error Banner */}
          {errorMsg ? (
            <View style={styles.errorBanner}>
              <Ionicons name="alert-circle" size={18} color={COLORS.danger} />
              <Text style={styles.errorBannerText}>{errorMsg}</Text>
            </View>
          ) : null}

          {/* Form Fields */}
          <View style={styles.form}>
            <Input
              label="Email Address"
              placeholder="alex.mercer@novashop.com"
              value={email}
              onChangeText={(t) => {
                setEmail(t);
                setErrorMsg('');
              }}
              autoCapitalize="none"
              keyboardType="email-address"
              leftIcon={<Ionicons name="mail-outline" size={20} color={COLORS.textMuted} />}
            />

            <Input
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChangeText={(t) => {
                setPassword(t);
                setErrorMsg('');
              }}
              isPassword
              leftIcon={<Ionicons name="lock-closed-outline" size={20} color={COLORS.textMuted} />}
            />

            <TouchableOpacity
              onPress={() => router.push('/auth/forgot-password')}
              style={styles.forgotBtn}
            >
              <Text style={styles.forgotText}>Forgot password?</Text>
            </TouchableOpacity>

            <Button
              title="Sign In"
              onPress={handleLogin}
              loading={isLoading}
              size="lg"
              style={styles.submitBtn}
            />

            <TouchableOpacity
              onPress={handleGuest}
              style={styles.guestLink}
              activeOpacity={0.7}
            >
              <Text style={styles.guestText}>
                Browse collections as <Text style={styles.guestBold}>Guest</Text>
              </Text>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>New to NOVA SHOP?</Text>
            <TouchableOpacity onPress={() => router.push('/auth/signup')}>
              <Text style={styles.signUpText}>Create Account</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.card,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  brandHeader: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
    marginTop: SPACING.sm,
  },
  logoBadge: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  logoLetter: {
    fontSize: 30,
    ...FONTS.extraBold,
    color: COLORS.secondary,
  },
  welcomeTitle: {
    fontSize: 24,
    ...FONTS.bold,
    color: COLORS.text,
    letterSpacing: -0.5,
    marginBottom: 6,
  },
  welcomeSubtitle: {
    fontSize: 13,
    ...FONTS.regular,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 19,
    maxWidth: 300,
  },
  socialSection: {
    gap: 10,
    marginBottom: SPACING.lg,
  },
  appleBtn: {
    width: '100%',
    backgroundColor: COLORS.primary,
  },
  googleBtn: {
    width: '100%',
    borderColor: COLORS.border,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: SPACING.md,
    width: '100%',
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },
  dividerText: {
    paddingHorizontal: 12,
    fontSize: 11,
    ...FONTS.bold,
    color: COLORS.textMuted,
    letterSpacing: 0.8,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.dangerLight,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.md,
    gap: 8,
  },
  errorBannerText: {
    fontSize: 13,
    color: COLORS.danger,
    ...FONTS.medium,
    flex: 1,
  },
  form: {
    marginBottom: SPACING.lg,
  },
  forgotBtn: {
    alignSelf: 'flex-end',
    marginBottom: SPACING.lg,
  },
  forgotText: {
    fontSize: 13,
    ...FONTS.semiBold,
    color: COLORS.accent,
  },
  submitBtn: {
    width: '100%',
    marginBottom: SPACING.md,
  },
  guestLink: {
    paddingVertical: 10,
    alignItems: 'center',
  },
  guestText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    ...FONTS.regular,
  },
  guestBold: {
    ...FONTS.bold,
    color: COLORS.primary,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: 'auto',
    paddingVertical: SPACING.md,
  },
  footerText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    ...FONTS.regular,
  },
  signUpText: {
    fontSize: 14,
    ...FONTS.bold,
    color: COLORS.primary,
  },
});
