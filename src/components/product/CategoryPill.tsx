import React from 'react';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, RADIUS, SPACING } from '../../constants/theme';
import { Category } from '../../constants/categories';

interface CategoryPillProps {
  category: Category;
  isSelected?: boolean;
  onPress: () => void;
}

export const CategoryPill: React.FC<CategoryPillProps> = ({
  category,
  isSelected = false,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={[styles.pill, isSelected && styles.selectedPill]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Ionicons
        name={category.icon as any}
        size={16}
        color={isSelected ? COLORS.secondary : COLORS.text}
        style={styles.icon}
      />
      <Text style={[styles.text, isSelected && styles.selectedText]}>
        {category.name}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: RADIUS.round,
    marginRight: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  selectedPill: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  icon: {
    marginRight: 6,
  },
  text: {
    fontSize: 13,
    ...FONTS.medium,
    color: COLORS.text,
  },
  selectedText: {
    color: COLORS.secondary,
    ...FONTS.semiBold,
  },
});
