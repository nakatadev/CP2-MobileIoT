import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export default function CartItem({ item, onIncrement, onDecrement, onRemove }) {
  const { colors, radii, fontSizes } = useTheme();
  const subtotal = item.price * item.quantity;

  return (
    <View style={[styles.row, { backgroundColor: colors.card, borderRadius: radii.md, shadowColor: colors.shadow }]}>
      <Image source={{ uri: item.image }} style={[styles.image, { borderRadius: radii.sm }]} />
      <View style={styles.middle}>
        <Text style={[styles.name, { color: colors.text, fontSize: fontSizes.md }]} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={[styles.subtotal, { color: colors.primary, fontSize: fontSizes.md }]}>
          R$ {subtotal.toFixed(2).replace('.', ',')}
        </Text>
        <View style={styles.qtyRow}>
          <TouchableOpacity
            onPress={onDecrement}
            style={[styles.qtyBtn, { borderColor: colors.border }]}
            hitSlop={6}
          >
            <Ionicons name="remove" size={16} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.qty, { color: colors.text, fontSize: fontSizes.md }]}>{item.quantity}</Text>
          <TouchableOpacity
            onPress={onIncrement}
            style={[styles.qtyBtn, { borderColor: colors.border }]}
            hitSlop={6}
          >
            <Ionicons name="add" size={16} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity onPress={onRemove} style={styles.removeBtn} hitSlop={10}>
        <Ionicons name="trash-outline" size={20} color={colors.error} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
    shadowOpacity: 1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    elevation: 1,
  },
  image: { width: 64, height: 64, marginRight: 12, backgroundColor: '#EEE' },
  middle: { flex: 1 },
  name: { fontWeight: '700' },
  subtotal: { fontWeight: '700', marginTop: 4 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  qtyBtn: {
    width: 28,
    height: 28,
    borderWidth: 1,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qty: { marginHorizontal: 14, fontWeight: '700' },
  removeBtn: { padding: 6 },
});
