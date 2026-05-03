import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';
import CartItem from '../../components/CartItem';
import EmptyState from '../../components/EmptyState';
import Button from '../../components/Button';
import Toast from '../../components/Toast';

const PAYMENT_OPTIONS = [
  { id: 'pix', label: 'Pix', icon: 'qr-code-outline' },
  { id: 'credito', label: 'Crédito', icon: 'card-outline' },
  { id: 'debito', label: 'Débito', icon: 'wallet-outline' },
];

export default function CarrinhoScreen() {
  const router = useRouter();
  const { colors, fontSizes, spacing, radii } = useTheme();
  const { cart, updateQuantity, removeFromCart, subtotal, checkout, clearCart } = useCart();
  const [payment, setPayment] = useState('pix');
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' });

  const handleCheckout = async () => {
    setSubmitting(true);
    const result = await checkout(payment);
    setSubmitting(false);
    if (result.ok) {
      setToast({
        visible: true,
        message: `Pedido confirmado! Código #${result.order.pickupCode}`,
        type: 'success',
      });
      setTimeout(() => router.push('/(tabs)/pedidos'), 1200);
    } else {
      setToast({ visible: true, message: result.message || 'Erro ao finalizar.', type: 'error' });
    }
  };

  const total = subtotal;
  const isEmpty = cart.length === 0;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <Toast {...toast} onHide={() => setToast({ ...toast, visible: false })} />
      <View style={[styles.header, { paddingHorizontal: spacing.lg, paddingTop: spacing.sm }]}>
        <Text style={[styles.title, { color: colors.text, fontSize: fontSizes.xxl }]}>Carrinho</Text>
        {!isEmpty ? (
          <TouchableOpacity onPress={clearCart} hitSlop={8}>
            <Text style={{ color: colors.error, fontWeight: '600', fontSize: fontSizes.sm }}>
              Limpar
            </Text>
          </TouchableOpacity>
        ) : null}
      </View>

      {isEmpty ? (
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <EmptyState
            icon="cart-outline"
            title="Seu carrinho está vazio"
            message="Adicione itens do cardápio para começar seu pedido."
          />
          <View style={{ paddingHorizontal: spacing.lg }}>
            <Button title="Ver cardápio" onPress={() => router.push('/(tabs)')} />
          </View>
        </View>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingTop: spacing.md, paddingBottom: spacing.md }}
            renderItem={({ item }) => (
              <CartItem
                item={item}
                onIncrement={() => updateQuantity(item.id, item.quantity + 1)}
                onDecrement={() => updateQuantity(item.id, item.quantity - 1)}
                onRemove={() => removeFromCart(item.id)}
              />
            )}
            ListFooterComponent={
              <View style={{ marginTop: spacing.md }}>
                <Text
                  style={[styles.sectionTitle, { color: colors.text, fontSize: fontSizes.md }]}
                >
                  Forma de pagamento
                </Text>
                <View style={styles.paymentRow}>
                  {PAYMENT_OPTIONS.map((opt) => {
                    const active = payment === opt.id;
                    return (
                      <TouchableOpacity
                        key={opt.id}
                        onPress={() => setPayment(opt.id)}
                        activeOpacity={0.85}
                        style={[
                          styles.paymentBtn,
                          {
                            backgroundColor: active ? colors.primary : colors.surface,
                            borderColor: active ? colors.primary : colors.border,
                            borderRadius: radii.md,
                          },
                        ]}
                      >
                        <Ionicons
                          name={opt.icon}
                          size={20}
                          color={active ? '#FFF' : colors.text}
                        />
                        <Text
                          style={{
                            color: active ? '#FFF' : colors.text,
                            fontWeight: '600',
                            marginTop: 4,
                            fontSize: fontSizes.sm,
                          }}
                        >
                          {opt.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            }
          />
          <View
            style={[
              styles.footer,
              {
                backgroundColor: colors.surface,
                borderTopColor: colors.border,
                paddingHorizontal: spacing.lg,
                paddingTop: spacing.md,
                paddingBottom: spacing.lg,
              },
            ]}
          >
            <View style={styles.totalRow}>
              <Text style={{ color: colors.textSecondary, fontSize: fontSizes.sm }}>Total</Text>
              <Text style={[styles.total, { color: colors.text, fontSize: fontSizes.xxl }]}>
                R$ {total.toFixed(2).replace('.', ',')}
              </Text>
            </View>
            <Button
              title="Finalizar pedido"
              onPress={handleCheckout}
              loading={submitting}
              icon={<Ionicons name="checkmark-circle" size={20} color="#FFF" />}
            />
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 8,
  },
  title: { fontWeight: '800' },
  sectionTitle: { fontWeight: '700', marginBottom: 12 },
  paymentRow: { flexDirection: 'row', justifyContent: 'space-between' },
  paymentBtn: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1.5,
    marginHorizontal: 4,
  },
  footer: { borderTopWidth: 1 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  total: { fontWeight: '900' },
});
