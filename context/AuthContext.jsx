import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const USERS_KEY = '@fiap-cantina:users';
const SESSION_KEY = 'fiap-cantina-session';

const AuthContext = createContext(null);

const secureAvailable = Platform.OS !== 'web';

async function saveSession(session) {
  const value = JSON.stringify(session);
  if (secureAvailable) {
    await SecureStore.setItemAsync(SESSION_KEY, value);
  } else {
    await AsyncStorage.setItem(SESSION_KEY, value);
  }
}

async function loadSession() {
  let raw = null;
  if (secureAvailable) {
    raw = await SecureStore.getItemAsync(SESSION_KEY);
  } else {
    raw = await AsyncStorage.getItem(SESSION_KEY);
  }
  return raw ? JSON.parse(raw) : null;
}

async function clearSession() {
  if (secureAvailable) {
    await SecureStore.deleteItemAsync(SESSION_KEY);
  } else {
    await AsyncStorage.removeItem(SESSION_KEY);
  }
}

async function loadUsers() {
  const raw = await AsyncStorage.getItem(USERS_KEY);
  return raw ? JSON.parse(raw) : [];
}

async function saveUsers(users) {
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const session = await loadSession();
        if (session) setUser(session);
      } catch (e) {
        console.warn('Falha ao restaurar sessão', e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const register = async ({ name, email, password }) => {
    const users = await loadUsers();
    const normalized = email.trim().toLowerCase();
    if (users.find((u) => u.email === normalized)) {
      return { ok: false, message: 'Já existe uma conta com este e-mail.' };
    }
    const newUser = {
      id: String(Date.now()),
      name: name.trim(),
      email: normalized,
      password,
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    await saveUsers(users);
    const publicUser = { id: newUser.id, name: newUser.name, email: newUser.email };
    setUser(publicUser);
    await saveSession(publicUser);
    return { ok: true };
  };

  const login = async ({ email, password }) => {
    const users = await loadUsers();
    const normalized = email.trim().toLowerCase();
    const found = users.find((u) => u.email === normalized && u.password === password);
    if (!found) {
      return { ok: false, message: 'E-mail ou senha incorretos.' };
    }
    const publicUser = { id: found.id, name: found.name, email: found.email };
    setUser(publicUser);
    await saveSession(publicUser);
    return { ok: true };
  };

  const logout = async () => {
    setUser(null);
    await clearSession();
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth deve ser usado dentro de AuthProvider');
  return ctx;
}
