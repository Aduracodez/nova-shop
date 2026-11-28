import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { Header } from '../../components/common/Header';

export default function SettingsScreen() {
  const router = useRouter();

  const [pushEnabled, setPushEnabled] = useState(true);
  const [emailUpdates, setEmailUpdates] = useState(true);
  const [faceIdEnabled, setFaceIdEnabled] = useState(true);
  const [currency, setCurrency] = useState('USD ($)');

  const handleCurrencySwitch = () => {
    Alert.alert('Select Currency', 'Choose your preferred shopping currency', [
      { text: 'USD ($)', onPress: () => setCurrency('USD ($)') },
      { text: 'EUR (€)', onPress: () => setCurrency('EUR (€)') },
      { text: 'GBP (£)', onPress: () => setCurrency('GBP (£)') },
      { text: 'CAD ($)', onPress: () => setCurrency('CAD ($)') },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleClearCache = () => {
    Alert.alert('Cache Cleared', 'Local image cache and temporary catalog data cleared successfully.');
  };

  const handleConciergeContact = () => {
    Alert.alert(
      'NOVA Concierge 24/7',
      'For bespoke styling, order inquiries, or private consultations:\n\nEmail: concierge@novashop.com\nDirect Line: +1 (800) 555-NOVA\nOperating Hours: 24/7 Global Service',
      [{ text: 'Close' }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Settings & Privacy" showBack showCart />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Concierge & Support Card */}
        <TouchableOpacity style={styles.conciergeCard} onPress={handleConciergeContact} activeOpacity={0.88}>
          <View style={styles.conciergeIconBox}>
            <Ionicons name="diamond-outline" size={24} color="#FFD700" />
          </View>
          <View style={styles.conciergeTextBox}>
            <Text style={styles.conciergeTitle}>NOVA Private Concierge</Text>
            <Text style={styles.conciergeSub}>Dedicated 24/7 client advisor & order specialist</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="rgba(255, 255, 255, 0.7)" />
        </TouchableOpacity>

        {/* Notifications Group */}
        <View style={styles.group}>
          <Text style={styles.groupTitle}>Notifications</Text>

          <View style={styles.row}>
            <View style={styles.rowLabelGroup}>
              <Text style={styles.rowTitle}>Push Notifications</Text>
              <Text style={styles.rowSub}>Order updates, courier tracking & delivery notices</Text>
            </View>
            <Switch
              value={pushEnabled}
              onValueChange={setPushEnabled}
              trackColor={{ false: COLORS.border, true: COLORS.primary }}
            />
          </View>

          <View style={styles.row}>
            <View style={styles.rowLabelGroup}>
              <Text style={styles.rowTitle}>Promotional Updates</Text>
              <Text style={styles.rowSub}>VIP private sales, seasonal drops and special codes</Text>
            </View>
            <Switch
              value={emailUpdates}
              onValueChange={setEmailUpdates}
              trackColor={{ false: COLORS.border, true: COLORS.primary }}
            />
          </View>
        </View>

        {/* Security Group */}
        <View style={styles.group}>
          <Text style={styles.groupTitle}>Security & Biometrics</Text>

          <View style={styles.row}>
            <View style={styles.rowLabelGroup}>
              <Text style={styles.rowTitle}>Face ID / Touch ID</Text>
              <Text style={styles.rowSub}>Quick biometric authentication during checkout</Text>
            </View>
            <Switch
              value={faceIdEnabled}
              onValueChange={setFaceIdEnabled}
              trackColor={{ false: COLORS.border, true: COLORS.primary }}
            />
          </View>

          <TouchableOpacity
            style={styles.clickableRow}
            onPress={() => router.push('/auth/forgot-password')}
          >
            <Text style={styles.rowTitle}>Change Password</Text>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
          </TouchableOpacity>
        </View>

        {/* Preferences Group */}
        <View style={styles.group}>
          <Text style={styles.groupTitle}>Regional Preferences</Text>

          <TouchableOpacity style={styles.clickableRow} onPress={handleCurrencySwitch}>
            <View>
              <Text style={styles.rowTitle}>Display Currency</Text>
              <Text style={styles.rowSub}>{currency}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.clickableRow}
            onPress={() => Alert.alert('Language', 'NOVA SHOP is currently set to English (US).')}
          >
            <View>
              <Text style={styles.rowTitle}>App Language</Text>
              <Text style={styles.rowSub}>English (US)</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
          </TouchableOpacity>
        </View>

        {/* App Data & Legal */}
        <View style={styles.group}>
          <Text style={styles.groupTitle}>App Data & Legal</Text>

          <TouchableOpacity style={styles.clickableRow} onPress={handleClearCache}>
            <Text style={styles.rowTitle}>Clear Image Cache</Text>
            <Text style={styles.cacheSize}>24.8 MB</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.clickableRow}
            onPress={() =>
              Alert.alert(
                'Terms of Service',
                'NOVA SHOP terms of service define authentic luxury guarantee, global express shipment criteria, and secure buyer protection.'
              )
            }
          >
            <Text style={styles.rowTitle}>Terms of Service</Text>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.clickableRow}
            onPress={() =>
              Alert.alert(
                'Privacy Policy',
                'Your data is never sold. All transactions use end-to-end encryption according to strict global compliance standards.'
              )
            }
          >
            <Text style={styles.rowTitle}>Privacy Policy</Text>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
          </TouchableOpacity>
        </View>

        {/* Brand Copyright Info */}
        <View style={styles.aboutBox}>
          <Text style={styles.aboutTitle}>NOVA SHOP ATELIER</Text>
          <Text style={styles.aboutVersion}>Version 1.0.0 (Official Release)</Text>
          <Text style={styles.aboutCopyright}>© 2026 NOVA SHOP Inc. All rights reserved.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxxl,
  },
  conciergeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
    ...SHADOWS.medium,
  },
  conciergeIconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  conciergeTextBox: {
    flex: 1,
  },
  conciergeTitle: {
    fontSize: 14,
    ...FONTS.bold,
    color: COLORS.secondary,
  },
  conciergeSub: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.75)',
    marginTop: 2,
  },
  group: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.soft,
  },
  groupTitle: {
    fontSize: 11,
    ...FONTS.bold,
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: SPACING.sm,
    paddingHorizontal: SPACING.xs,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  rowLabelGroup: {
    flex: 1,
    marginRight: SPACING.md,
  },
  rowTitle: {
    fontSize: 14,
    ...FONTS.medium,
    color: COLORS.text,
  },
  rowSub: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  clickableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  cacheSize: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  aboutBox: {
    alignItems: 'center',
    paddingVertical: SPACING.xl,
  },
  aboutTitle: {
    fontSize: 12,
    ...FONTS.bold,
    color: COLORS.text,
    letterSpacing: 2,
    marginBottom: 4,
  },
  aboutVersion: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginBottom: 2,
  },
  aboutCopyright: {
    fontSize: 10,
    color: COLORS.textMuted,
  },
});
