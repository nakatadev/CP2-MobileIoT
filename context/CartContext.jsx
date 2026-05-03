import React, { createContext, useContext, useEffect, useState, useMemo, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

const cartKey = (userId) => `@fiap-cantina:cart:${userId}`;
const ordersKey = (userId) => `@fiap-cantina:orders:${userId}`;

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (!user) {
      setCart([]);
      setOrders([]);
      setHydrated(true);
      return;
    }
    setHydrated(false);
    (async () => {
      try {
        const [rawCart, rawOrders] = await Promise.all([
          AsyncStorage.getItem(cartKey(user.id)),
          AsyncStorage.getItem(ordersKey(user.id)),
        ]);
        setCart(rawCart ? JSON.parse(rawCart) : []);
        setOrders(rawOrders ? JSON.parse(rawOrders) : []);
      } catch (e) {
        console.warn('Falha ao carregar dados do carrinho/pedidos', e);
      } finally {
        setHydrated(true);
      }
    })();
  }, [user]);

  const persistCart = useCallback(async (next) => {
    if (!user) return;
    await AsyncStorage.setItem(cartKey(user.id), JSON.stringify(next));
  }, [user]);

  const persistOrders = useCallback(async (next) => {
    if (!user) return;
    await AsyncStorage.setItem(ordersKey(user.id), JSON.stringify(next));
  }, [user]);

  const addToCart = useCallback(async (product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      let next;
      if (existing) {
        next = prev.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + qty } : p
        );
      } else {
        next = [...prev, { ...product, quantity: qty }];
      }
      persistCart(next);
      return next;
    });
  }, [persistCart]);

  const updateQuantity = useCallback(async (productId, quantity) => {
    setCart((prev) => {
      let next;
      if (quantity <= 0) {
        next = prev.filter((p) => p.id !== productId);
      } else {
        next = prev.map((p) => (p.id === productId ? { ...p, quantity } : p));
      }
      persistCart(next);
      return next;
    });
  }, [persistCart]);

  const removeFromCart = useCallback(async (productId) => {
    setCart((prev) => {
      const next = prev.filter((p) => p.id !== productId);
      persistCart(next);
      return next;
    });
  }, [persistCart]);

  const clearCart = useCallback(async () => {
    setCart([]);
    if (user) await AsyncStorage.removeItem(cartKey(user.id));
  }, [user]);

  const checkout = useCallback(async (paymentMethod = 'pix') => {
    if (cart.length === 0) return { ok: false, message: 'Carrinho vazio.' };
    const order = {
      id: String(Date.now()),
      items: cart,
      total: cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
      paymentMethod,
      status: 'preparando',
      createdAt: new Date().toISOString(),
      pickupCode: Math.random().toString(36).slice(2, 7).toUpperCase(),
    };
    const nextOrders = [order, ...orders];
    setOrders(nextOrders);
    await persistOrders(nextOrders);
    await clearCart();
    return { ok: true, order };
  }, [cart, orders, persistOrders, clearCart]);

  const cancelOrder = useCallback(async (orderId) => {
    setOrders((prev) => {
      const next = prev.map((o) =>
        o.id === orderId ? { ...o, status: 'cancelado' } : o
      );
      persistOrders(next);
      return next;
    });
  }, [persistOrders]);

  const totals = useMemo(() => {
    const itemCount = cart.reduce((acc, p) => acc + p.quantity, 0);
    const subtotal = cart.reduce((acc, p) => acc + p.price * p.quantity, 0);
    return { itemCount, subtotal };
  }, [cart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        orders,
        hydrated,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        checkout,
        cancelOrder,
        ...totals,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart deve ser usado dentro de CartProvider');
  return ctx;
}
