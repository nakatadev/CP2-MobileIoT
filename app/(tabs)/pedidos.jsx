import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';
import OrderCard from '../../components/OrderCard';
import EmptyState from '../../components/EmptyState';
import Button from '../../components/Button';
import Toast from '../../components/Toast';

export default function PedidosScreen() {
  const router = useRouter();
  const { colors, fontSizes, spacing } = useTheme();
  const { orders, hydrated, cancelOrder } = useCart();
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' });

  const handleCancel = async (id) => {
    await cancelOrder(id);
    setToast({ visible: true, message: 'Pedido cancelado.', type: 'success' });
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <Toast {...toast} onHide={() => setToast({ ...toast, visible: false })} />
      <View style={[styles.header, { paddingHorizontal: spacing.lg, paddingTop: spacing.sm }]}>
        <Text style={[styles.title, { color: colors.text, fontSize: fontSizes.xxl }]}>
          Meus pedidos
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary, fontSize: fontSizes.sm }]}>
          Histórico de pedidos realizados
        </Text>
      </View>

      {!hydrated ? (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : orders.length === 0 ? (
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <EmptyState
            icon="receipt-outline"
            title="Nenhum pedido ainda"
            message="Quando você fizer um pedido, ele aparecerá aqui."
          />
          <View style={{ paddingHorizontal: spacing.lg }}>
            <Button title="Ver cardápio" onPress={() => router.push('/(tabs)')} />
          </View>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{
            paddingHorizontal: spacing.lg,
            paddingTop: spacing.md,
            paddingBottom: spacing.xxl,
          }}
          renderItem={({ item }) => <OrderCard order={item} onCancel={handleCancel} />}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: { paddingBottom: 8 },
  title: { fontWeight: '800' },
  subtitle: { marginTop: 4 },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
