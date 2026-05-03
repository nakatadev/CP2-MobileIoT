import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import ProductCard from '../../components/ProductCard';
import EmptyState from '../../components/EmptyState';
import Toast from '../../components/Toast';
import { CATEGORIES, MENU } from '../../constants/menu';

export default function CardapioScreen() {
  const { colors, fontSizes, spacing, radii } = useTheme();
  const { user } = useAuth();
  const { addToCart } = useCart();

  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('todos');
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' });

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => {
      setItems(MENU);
      setLoading(false);
    }, 600);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return items.filter((p) => {
      const matchesCat = activeCategory === 'todos' || p.category === activeCategory;
      const matchesSearch =
        !term || p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term);
      return matchesCat && matchesSearch;
    });
  }, [items, search, activeCategory]);

  const handleAdd = (product) => {
    addToCart(product, 1);
    setToast({ visible: true, message: `${product.name} adicionado ao carrinho`, type: 'success' });
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <Toast {...toast} onHide={() => setToast({ ...toast, visible: false })} />
      <View style={[styles.header, { paddingHorizontal: spacing.lg, paddingTop: spacing.sm }]}>
        <View>
          <Text style={[styles.greeting, { color: colors.textSecondary, fontSize: fontSizes.sm }]}>
            Olá, {user?.name?.split(' ')[0] || 'estudante'} 👋
          </Text>
          <Text style={[styles.title, { color: colors.text, fontSize: fontSizes.xxl }]}>
            Cardápio da Cantina
          </Text>
        </View>
      </View>

      <View style={[styles.searchWrap, { paddingHorizontal: spacing.lg, marginTop: spacing.md }]}>
        <View
          style={[
            styles.searchBox,
            { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radii.md },
          ]}
        >
          <Ionicons name="search" size={18} color={colors.textMuted} />
          <TextInput
            style={[styles.searchInput, { color: colors.text, fontSize: fontSizes.md }]}
            placeholder="Buscar lanches, bebidas..."
            placeholderTextColor={colors.textMuted}
            value={search}
            onChangeText={setSearch}
          />
          {search ? (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={18} color={colors.textMuted} />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      <FlatList
        data={CATEGORIES}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingVertical: spacing.md }}
        renderItem={({ item }) => {
          const active = item.id === activeCategory;
          return (
            <TouchableOpacity
              onPress={() => setActiveCategory(item.id)}
              activeOpacity={0.85}
              style={[
                styles.chip,
                {
                  backgroundColor: active ? colors.primary : colors.surface,
                  borderColor: active ? colors.primary : colors.border,
                  borderRadius: radii.pill,
                  marginRight: 8,
                },
              ]}
            >
              <Text
                style={{
                  color: active ? '#FFFFFF' : colors.text,
                  fontWeight: '600',
                  fontSize: fontSizes.sm,
                }}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        }}
      />

      {loading ? (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={{ color: colors.textSecondary, marginTop: 12 }}>Carregando cardápio...</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.xxl }}
          renderItem={({ item }) => <ProductCard product={item} onAdd={handleAdd} />}
          ListEmptyComponent={
            <EmptyState
              icon="search-outline"
              title="Nenhum item encontrado"
              message="Tente outra busca ou selecione uma categoria diferente."
            />
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  greeting: { fontWeight: '500' },
  title: { fontWeight: '800', marginTop: 2 },
  searchWrap: {},
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    paddingHorizontal: 12,
    height: 48,
  },
  searchInput: { flex: 1, marginLeft: 8 },
  chip: { paddingHorizontal: 16, paddingVertical: 8, borderWidth: 1 },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
