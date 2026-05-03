import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import Button from '../../components/Button';
import Toast from '../../components/Toast';

export default function PerfilScreen() {
  const { colors, fontSizes, spacing, radii, mode, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const { orders } = useCart();
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' });

  const initials = (user?.name || '?')
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const totalSpent = orders
    .filter((o) => o.status !== 'cancelado')
    .reduce((acc, o) => acc + o.total, 0);

  const completedOrders = orders.filter((o) => o.status !== 'cancelado').length;

  const handleLogout = async () => {
    await logout();
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <Toast {...toast} onHide={() => setToast({ ...toast, visible: false })} />
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: spacing.xxl }}>
        <Text style={[styles.title, { color: colors.text, fontSize: fontSizes.xxl }]}>
          Meu perfil
        </Text>

        <View
          style={[
            styles.profileCard,
            { backgroundColor: colors.card, borderRadius: radii.lg, marginTop: spacing.md },
          ]}
        >
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
          <View style={{ flex: 1, marginLeft: 16 }}>
            <Text style={[styles.name, { color: colors.text, fontSize: fontSizes.lg }]}>
              {user?.name}
            </Text>
            <Text style={{ color: colors.textSecondary, fontSize: fontSizes.sm }}>
              {user?.email}
            </Text>
          </View>
        </View>

        <View style={[styles.statsRow, { marginTop: spacing.lg }]}>
          <View
            style={[
              styles.statCard,
              { backgroundColor: colors.card, borderRadius: radii.md },
            ]}
          >
            <Ionicons name="receipt-outline" size={22} color={colors.primary} />
            <Text style={[styles.statValue, { color: colors.text, fontSize: fontSizes.xl }]}>
              {completedOrders}
            </Text>
            <Text style={{ color: colors.textSecondary, fontSize: fontSizes.xs }}>
              Pedidos
            </Text>
          </View>
          <View
            style={[
              styles.statCard,
              { backgroundColor: colors.card, borderRadius: radii.md },
            ]}
          >
            <Ionicons name="cash-outline" size={22} color={colors.primary} />
            <Text style={[styles.statValue, { color: colors.text, fontSize: fontSizes.xl }]}>
              R$ {totalSpent.toFixed(2).replace('.', ',')}
            </Text>
            <Text style={{ color: colors.textSecondary, fontSize: fontSizes.xs }}>
              Gasto total
            </Text>
          </View>
        </View>

        <Text
          style={[
            styles.sectionTitle,
            { color: colors.textSecondary, marginTop: spacing.lg, fontSize: fontSizes.xs },
          ]}
        >
          PREFERÊNCIAS
        </Text>

        <View style={[styles.menuCard, { backgroundColor: colors.card, borderRadius: radii.md }]}>
          <View style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Ionicons name={mode === 'dark' ? 'moon' : 'sunny'} size={22} color={colors.primary} />
              <View style={{ marginLeft: 12 }}>
                <Text style={{ color: colors.text, fontWeight: '600', fontSize: fontSizes.md }}>
                  Modo escuro
                </Text>
                <Text style={{ color: colors.textMuted, fontSize: fontSizes.xs }}>
                  {mode === 'dark' ? 'Ativado' : 'Desativado'}
                </Text>
              </View>
            </View>
            <Switch
              value={mode === 'dark'}
              onValueChange={toggleTheme}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <Text
          style={[
            styles.sectionTitle,
            { color: colors.textSecondary, marginTop: spacing.lg, fontSize: fontSizes.xs },
          ]}
        >
          SOBRE
        </Text>

        <View style={[styles.menuCard, { backgroundColor: colors.card, borderRadius: radii.md }]}>
          <View style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Ionicons name="information-circle-outline" size={22} color={colors.primary} />
              <Text style={{ color: colors.text, fontWeight: '600', fontSize: fontSizes.md, marginLeft: 12 }}>
                Versão
              </Text>
            </View>
            <Text style={{ color: colors.textMuted, fontSize: fontSizes.sm }}>1.0.0</Text>
          </View>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Ionicons name="school-outline" size={22} color={colors.primary} />
              <Text style={{ color: colors.text, fontWeight: '600', fontSize: fontSizes.md, marginLeft: 12 }}>
                Instituição
              </Text>
            </View>
            <Text style={{ color: colors.textMuted, fontSize: fontSizes.sm }}>FIAP</Text>
          </View>
        </View>

        <View style={{ marginTop: spacing.xl }}>
          <Button
            title="Sair da conta"
            onPress={handleLogout}
            variant="danger"
            icon={<Ionicons name="log-out-outline" size={20} color="#FFF" />}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  title: { fontWeight: '800' },
  profileCard: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  avatar: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#FFF', fontWeight: '800', fontSize: 22 },
  name: { fontWeight: '700' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  statCard: { flex: 1, padding: 16, marginHorizontal: 4, alignItems: 'flex-start' },
  statValue: { fontWeight: '800', marginTop: 8 },
  sectionTitle: { fontWeight: '700', letterSpacing: 1, marginBottom: 8 },
  menuCard: { padding: 4 },
  menuItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 12 },
  menuLeft: { flexDirection: 'row', alignItems: 'center' },
  divider: { height: 1, marginHorizontal: 12 },
});
