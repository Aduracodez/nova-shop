import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Modal,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { useOrders } from '../../context/OrderContext';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { UserAddress } from '../../types';

export default function AddressesScreen() {
  const { addresses, addAddress, setDefaultAddress, deleteAddress } = useOrders();

  const [modalVisible, setModalVisible] = useState(false);
  const [title, setTitle] = useState('Home');
  const [recipientName, setRecipientName] = useState('');
  const [phone, setPhone] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');

  const handleAddNew = () => {
    if (!recipientName || !street || !city || !zipCode) {
      Alert.alert('Incomplete Address', 'Please fill in all required fields.');
      return;
    }

    addAddress({
      title,
      recipientName,
      phone: phone || '+1 (555) 000-0000',
      street,
      city,
      state: state || 'NY',
      zipCode,
      country: 'United States',
      isDefault: addresses.length === 0,
    });

    setModalVisible(false);
    // reset form
    setRecipientName('');
    setPhone('');
    setStreet('');
    setCity('');
    setState('');
    setZipCode('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Delivery Addresses" showBack showCart={false} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {addresses.map((item) => (
          <View
            key={item.id}
            style={[styles.addressCard, item.isDefault && styles.defaultCard]}
          >
            <View style={styles.cardTop}>
              <View style={styles.titleRow}>
                <Ionicons
                  name={item.title.toLowerCase().includes('office') ? 'business' : 'home'}
                  size={18}
                  color={COLORS.primary}
                />
                <Text style={styles.cardTitle}>{item.title}</Text>
                {item.isDefault && (
                  <View style={styles.defaultBadge}>
                    <Text style={styles.defaultBadgeText}>DEFAULT</Text>
                  </View>
                )}
              </View>

              <TouchableOpacity
                onPress={() => {
                  Alert.alert('Delete Address', 'Are you sure you want to delete this address?', [
                    { text: 'Cancel', style: 'cancel' },
                    { text: 'Delete', style: 'destructive', onPress: () => deleteAddress(item.id) },
                  ]);
                }}
              >
                <Ionicons name="trash-outline" size={18} color={COLORS.danger} />
              </TouchableOpacity>
            </View>

            <Text style={styles.recipientName}>{item.recipientName}</Text>
            <Text style={styles.addressLine}>{item.street}</Text>
            <Text style={styles.addressLine}>
              {item.city}, {item.state} {item.zipCode}, {item.country}
            </Text>
            <Text style={styles.phoneText}>Phone: {item.phone}</Text>

            {!item.isDefault && (
              <TouchableOpacity
                style={styles.setDefaultBtn}
                onPress={() => setDefaultAddress(item.id)}
              >
                <Text style={styles.setDefaultText}>Set as Default</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}

        <Button
          title="Add New Address"
          onPress={() => setModalVisible(true)}
          icon={<Ionicons name="add" size={20} color={COLORS.secondary} />}
          size="lg"
          style={styles.addBtn}
        />
      </ScrollView>

      {/* Add Address Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add Delivery Address</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color={COLORS.text} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalForm} showsVerticalScrollIndicator={false}>
              <Input
                label="Address Label"
                placeholder="e.g. Home, Office, Studio"
                value={title}
                onChangeText={setTitle}
              />
              <Input
                label="Recipient Full Name"
                placeholder="e.g. Alex Mercer"
                value={recipientName}
                onChangeText={setRecipientName}
              />
              <Input
                label="Phone Number"
                placeholder="+1 (555) 234-5678"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
              />
              <Input
                label="Street Address"
                placeholder="Street name & house/apartment number"
                value={street}
                onChangeText={setStreet}
              />
              <View style={styles.formRow}>
                <Input
                  label="City"
                  placeholder="New York"
                  value={city}
                  onChangeText={setCity}
                  containerStyle={{ flex: 1, marginRight: 8 }}
                />
                <Input
                  label="State"
                  placeholder="NY"
                  value={state}
                  onChangeText={setState}
                  containerStyle={{ width: 80 }}
                />
              </View>
              <Input
                label="ZIP Code"
                placeholder="10001"
                value={zipCode}
                onChangeText={setZipCode}
                keyboardType="numeric"
              />

              <Button
                title="Save Address"
                onPress={handleAddNew}
                size="lg"
                style={styles.saveBtn}
              />
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xxxl,
  },
  addressCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...SHADOWS.soft,
  },
  defaultCard: {
    borderColor: COLORS.primary,
    borderWidth: 1.5,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  cardTitle: {
    fontSize: 14,
    ...FONTS.bold,
    color: COLORS.text,
  },
  defaultBadge: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: RADIUS.xs,
  },
  defaultBadgeText: {
    fontSize: 9,
    ...FONTS.bold,
    color: COLORS.secondary,
  },
  recipientName: {
    fontSize: 14,
    ...FONTS.semiBold,
    color: COLORS.text,
    marginBottom: 2,
  },
  addressLine: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  phoneText: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  setDefaultBtn: {
    marginTop: SPACING.md,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    alignItems: 'flex-start',
  },
  setDefaultText: {
    fontSize: 12,
    ...FONTS.semiBold,
    color: COLORS.accent,
  },
  addBtn: {
    marginTop: SPACING.sm,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: COLORS.card,
    borderTopLeftRadius: RADIUS.xl,
    borderTopRightRadius: RADIUS.xl,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  modalTitle: {
    fontSize: 17,
    ...FONTS.bold,
    color: COLORS.text,
  },
  modalForm: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
  },
  formRow: {
    flexDirection: 'row',
  },
  saveBtn: {
    marginTop: SPACING.md,
    marginBottom: SPACING.xxxl,
  },
});
