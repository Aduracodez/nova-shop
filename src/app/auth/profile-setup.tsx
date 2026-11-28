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
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS, SPACING } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';

export default function ProfileSetupScreen() {
  const router = useRouter();
  const { user, updateProfile } = useAuth();

  const [fullName, setFullName] = useState(user?.fullName || '');
  const [phone, setPhone] = useState(user?.phone || '+1 (555) 234-5678');
  const [avatarIndex, setAvatarIndex] = useState(0);

  const AVATAR_OPTIONS = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
  ];

  const handleSave = async () => {
    await updateProfile({
      fullName: fullName.trim() || 'Alex Mercer',
      phone: phone.trim(),
      avatarUrl: AVATAR_OPTIONS[avatarIndex],
    });
    router.replace('/(tabs)');
  };

  const handleSkip = () => {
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
        >
          <View style={styles.topBar}>
            <TouchableOpacity onPress={handleSkip}>
              <Text style={styles.skipText}>Skip for now</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.header}>
            <Text style={styles.title}>Complete Your Profile</Text>
            <Text style={styles.subtitle}>
              Personalize your NOVA SHOP profile for faster ordering and VIP membership concierge.
            </Text>
          </View>

          {/* Avatar Selector */}
          <View style={styles.avatarSection}>
            <View style={styles.mainAvatarContainer}>
              <Image
                source={{ uri: AVATAR_OPTIONS[avatarIndex] }}
                style={styles.mainAvatar}
                contentFit="cover"
              />
              <View style={styles.cameraIconBadge}>
                <Ionicons name="camera" size={16} color={COLORS.secondary} />
              </View>
            </View>

            <Text style={styles.avatarPrompt}>Choose avatar style</Text>
            <View style={styles.avatarPickerRow}>
              {AVATAR_OPTIONS.map((uri, idx) => {
                const isSelected = avatarIndex === idx;
                return (
                  <TouchableOpacity
                    key={idx}
                    onPress={() => setAvatarIndex(idx)}
                    style={[
                      styles.avatarThumbWrapper,
                      isSelected && styles.selectedAvatarThumb,
                    ]}
                  >
                    <Image source={{ uri }} style={styles.avatarThumb} contentFit="cover" />
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Form */}
          <View style={styles.form}>
            <Input
              label="Full Name"
              value={fullName}
              onChangeText={setFullName}
              placeholder="Alex Mercer"
              leftIcon={<Ionicons name="person-outline" size={20} color={COLORS.textMuted} />}
            />

            <Input
              label="Phone Number"
              value={phone}
              onChangeText={setPhone}
              placeholder="+1 (555) 000-0000"
              keyboardType="phone-pad"
              leftIcon={<Ionicons name="call-outline" size={20} color={COLORS.textMuted} />}
            />

            <Button
              title="Save & Continue to Shop"
              onPress={handleSave}
              size="lg"
              style={styles.submitBtn}
            />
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
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  topBar: {
    alignItems: 'flex-end',
    marginBottom: SPACING.md,
  },
  skipText: {
    fontSize: 14,
    ...FONTS.semiBold,
    color: COLORS.textMuted,
  },
  header: {
    marginBottom: SPACING.xl,
  },
  title: {
    fontSize: 26,
    ...FONTS.bold,
    color: COLORS.text,
    letterSpacing: -0.5,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    ...FONTS.regular,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  mainAvatarContainer: {
    position: 'relative',
    marginBottom: SPACING.md,
  },
  mainAvatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 3,
    borderColor: COLORS.primary,
  },
  cameraIconBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    backgroundColor: COLORS.accent,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.card,
  },
  avatarPrompt: {
    fontSize: 12,
    ...FONTS.medium,
    color: COLORS.textMuted,
    marginBottom: SPACING.sm,
  },
  avatarPickerRow: {
    flexDirection: 'row',
    gap: 12,
  },
  avatarThumbWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  selectedAvatarThumb: {
    borderColor: COLORS.accent,
  },
  avatarThumb: {
    width: '100%',
    height: '100%',
  },
  form: {
    width: '100%',
  },
  submitBtn: {
    width: '100%',
    marginTop: SPACING.lg,
  },
});
