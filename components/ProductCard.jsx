import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export default function ProductCard({ product, onAdd }) {
  const { colors, radii, fontSizes, spacing } = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderRadius: radii.lg,
          shadowColor: colors.shadow,
          marginBottom: spacing.md,
        },
      ]}
    >
      <Image source={{ uri: product.image }} style={[styles.image, { borderRadius: radii.md }]} />
      <View style={styles.content}>
        <Text style={[styles.name, { color: colors.text, fontSize: fontSizes.md }]} numberOfLines={1}>
          {product.name}
        </Text>
        <Text style={[styles.desc, { color: colors.textSecondary, fontSize: fontSizes.xs }]} numberOfLines={2}>
          {product.description}
        </Text>
        <View style={styles.bottomRow}>
          <View>
            <Text style={[styles.price, { color: colors.primary, fontSize: fontSizes.lg }]}>
              R$ {product.price.toFixed(2).replace('.', ',')}
            </Text>
            <View style={styles.timeRow}>
              <Ionicons name="time-outline" size={12} color={colors.textMuted} />
              <Text style={[styles.time, { color: colors.textMuted, fontSize: fontSizes.xs }]}>
                {product.prepTime} min
              </Text>
            </View>
          </View>
          <TouchableOpacity
            onPress={() => onAdd(product)}
            activeOpacity={0.85}
            style={[styles.addBtn, { backgroundColor: colors.primary, borderRadius: radii.pill }]}
          >
            <Ionicons name="add" size={22} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 12,
    shadowOpacity: 1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 2,
  },
  image: { width: 92, height: 92, marginRight: 12, backgroundColor: '#EEE' },
  content: { flex: 1, justifyContent: 'space-between' },
  name: { fontWeight: '700' },
  desc: { marginTop: 2 },
  bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 6 },
  price: { fontWeight: '800' },
  timeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  time: { marginLeft: 4 },
  addBtn: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center' },
});
