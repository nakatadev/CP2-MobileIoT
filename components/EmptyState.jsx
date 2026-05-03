import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export default function EmptyState({ icon = 'sad-outline', title, message }) {
  const { colors, fontSizes, spacing } = useTheme();
  return (
    <View style={[styles.wrapper, { padding: spacing.xl }]}>
      <View
        style={[
          styles.iconWrap,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <Ionicons name={icon} size={48} color={colors.primary} />
      </View>
      <Text style={[styles.title, { color: colors.text, fontSize: fontSizes.lg }]}>{title}</Text>
      {message ? (
        <Text style={[styles.msg, { color: colors.textSecondary, fontSize: fontSizes.sm }]}>
          {message}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { alignItems: 'center', justifyContent: 'center', paddingVertical: 60 },
  iconWrap: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    marginBottom: 20,
  },
  title: { fontWeight: '700', marginBottom: 8, textAlign: 'center' },
  msg: { textAlign: 'center', maxWidth: 280, lineHeight: 20 },
});
