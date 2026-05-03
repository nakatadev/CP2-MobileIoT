import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

const STATUS_META = {
  preparando: { label: 'Preparando', icon: 'time', color: '#ED6C02' },
  pronto: { label: 'Pronto para retirar', icon: 'checkmark-circle', color: '#2E7D32' },
  cancelado: { label: 'Cancelado', icon: 'close-circle', color: '#D32F2F' },
};

function formatDate(iso) {
  const d = new Date(iso);
  const dia = String(d.getDate()).padStart(2, '0');
  const mes = String(d.getMonth() + 1).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${dia}/${mes} às ${hh}:${mm}`;
}

export default function OrderCard({ order, onCancel }) {
  const { colors, radii, fontSizes, spacing } = useTheme();
  const meta = STATUS_META[order.status] || STATUS_META.preparando;
  const itemsCount = order.items.reduce((acc, i) => acc + i.quantity, 0);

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
      <View style={styles.headerRow}>
        <View>
          <Text style={[styles.codeLabel, { color: colors.textMuted, fontSize: fontSizes.xs }]}>
            CÓDIGO DE RETIRADA
          </Text>
          <Text style={[styles.code, { color: colors.text, fontSize: fontSizes.xl }]}>
            #{order.pickupCode}
          </Text>
        </View>
        <View style={[styles.statusPill, { backgroundColor: meta.color + '20' }]}>
          <Ionicons name={meta.icon} size={14} color={meta.color} />
          <Text style={[styles.statusText, { color: meta.color, fontSize: fontSizes.xs }]}>
            {meta.label}
          </Text>
        </View>
      </View>

      <View style={[styles.divider, { backgroundColor: colors.border }]} />

      {order.items.map((item) => (
        <View key={item.id} style={styles.itemRow}>
          <Text style={[styles.itemName, { color: colors.textSecondary, fontSize: fontSizes.sm }]} numberOfLines={1}>
            {item.quantity}x {item.name}
          </Text>
          <Text style={{ color: colors.textSecondary, fontSize: fontSizes.sm }}>
            R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
          </Text>
        </View>
      ))}

      <View style={[styles.divider, { backgroundColor: colors.border }]} />

      <View style={styles.footerRow}>
        <Text style={{ color: colors.textMuted, fontSize: fontSizes.xs }}>
          {itemsCount} {itemsCount === 1 ? 'item' : 'itens'} • {formatDate(order.createdAt)}
        </Text>
        <Text style={[styles.total, { color: colors.text, fontSize: fontSizes.lg }]}>
          R$ {order.total.toFixed(2).replace('.', ',')}
        </Text>
      </View>

      {order.status === 'preparando' && onCancel ? (
        <TouchableOpacity
          onPress={() => onCancel(order.id)}
          style={[styles.cancelBtn, { borderColor: colors.error }]}
          activeOpacity={0.8}
        >
          <Ionicons name="close" size={16} color={colors.error} />
          <Text style={{ color: colors.error, fontWeight: '600', marginLeft: 6 }}>Cancelar pedido</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, shadowOpacity: 1, shadowOffset: { width: 0, height: 2 }, shadowRadius: 6, elevation: 2 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  codeLabel: { fontWeight: '600', letterSpacing: 0.5 },
  code: { fontWeight: '800', marginTop: 2 },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  statusText: { fontWeight: '700', marginLeft: 4 },
  divider: { height: 1, marginVertical: 12 },
  itemRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  itemName: { flex: 1, marginRight: 12 },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  total: { fontWeight: '800' },
  cancelBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderRadius: 8,
    paddingVertical: 10,
    marginTop: 12,
  },
});
