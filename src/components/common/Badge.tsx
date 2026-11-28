import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { COLORS, FONTS, RADIUS } from '../../constants/theme';

interface BadgeProps {
  label: string;
  variant?: 'discount' | 'new' | 'bestSeller' | 'stock' | 'accent' | 'neutral';
  style?: ViewStyle;
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'neutral',
  style,
}) => {
  const getBadgeStyle = () => {
    switch (variant) {
      case 'discount':
        return { bg: COLORS.dangerLight, text: COLORS.danger };
      case 'new':
        return { bg: COLORS.accentLight, text: COLORS.accent };
      case 'bestSeller':
        return { bg: COLORS.warningLight, text: COLORS.warning };
      case 'stock':
        return { bg: COLORS.successLight, text: COLORS.success };
      case 'accent':
        return { bg: COLORS.accent, text: COLORS.secondary };
      case 'neutral':
      default:
        return { bg: COLORS.borderLight, text: COLORS.textSecondary };
    }
  };

  const { bg, text } = getBadgeStyle();

  return (
    <View style={[styles.badge, { backgroundColor: bg }, style]}>
      <Text style={[styles.text, { color: text }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.round,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 11,
    ...FONTS.bold,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
});
