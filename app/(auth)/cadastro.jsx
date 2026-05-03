import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Link, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import Input from '../../components/Input';
import Button from '../../components/Button';
import Toast from '../../components/Toast';
import {
  validateEmail,
  validatePassword,
  validateName,
  validateConfirmPassword,
} from '../../utils/validators';

export default function CadastroScreen() {
  const { register } = useAuth();
  const router = useRouter();
  const { colors, fontSizes, spacing } = useTheme();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' });

  const setField = (key) => (val) => setForm((prev) => ({ ...prev, [key]: val }));
  const blur = (key) => () => setTouched((prev) => ({ ...prev, [key]: true }));

  const validate = () => {
    const e = {};
    const n = validateName(form.name);
    const em = validateEmail(form.email);
    const p = validatePassword(form.password);
    const c = validateConfirmPassword(form.password, form.confirm);
    if (n) e.name = n;
    if (em) e.email = em;
    if (p) e.password = p;
    if (c) e.confirm = c;
    return e;
  };

  const liveErrors = validate();
  const hasErrors = Object.keys(liveErrors).length > 0;
  const showError = (key) => (touched[key] ? liveErrors[key] : undefined);

  const onSubmit = async () => {
    setTouched({ name: true, email: true, password: true, confirm: true });
    const e = validate();
    if (Object.keys(e).length > 0) return;
    setSubmitting(true);
    const result = await register(form);
    setSubmitting(false);
    if (!result.ok) {
      setToast({ visible: true, message: result.message, type: 'error' });
    } else {
      setToast({ visible: true, message: 'Conta criada com sucesso!', type: 'success' });
    }
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top', 'bottom']}>
      <Toast {...toast} onHide={() => setToast({ ...toast, visible: false })} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={[styles.container, { padding: spacing.lg }]}
          keyboardShouldPersistTaps="handled"
        >
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn} hitSlop={10}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>

          <Text style={[styles.title, { color: colors.text, fontSize: fontSizes.xxl }]}>
            Criar conta
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary, fontSize: fontSizes.md }]}>
            Cadastre-se para fazer pedidos sem fila
          </Text>

          <View style={{ marginTop: spacing.lg }}>
            <Input
              label="Nome completo"
              placeholder="Maria da Silva"
              value={form.name}
              onChangeText={setField('name')}
              icon="person-outline"
              autoCapitalize="words"
              error={showError('name')}
              onBlur={blur('name')}
            />
            <Input
              label="E-mail"
              placeholder="seu@email.com"
              value={form.email}
              onChangeText={setField('email')}
              icon="mail-outline"
              autoCapitalize="none"
              keyboardType="email-address"
              error={showError('email')}
              onBlur={blur('email')}
            />
            <Input
              label="Senha"
              placeholder="Mínimo de 6 caracteres"
              value={form.password}
              onChangeText={setField('password')}
              icon="lock-closed-outline"
              secureTextEntry
              error={showError('password')}
              onBlur={blur('password')}
            />
            <Input
              label="Confirmar senha"
              placeholder="Repita sua senha"
              value={form.confirm}
              onChangeText={setField('confirm')}
              icon="shield-checkmark-outline"
              secureTextEntry
              error={showError('confirm')}
              onBlur={blur('confirm')}
            />

            <Button
              title="Cadastrar"
              onPress={onSubmit}
              loading={submitting}
              disabled={hasErrors && Object.keys(touched).length > 0}
            />

            <View style={styles.loginRow}>
              <Text style={{ color: colors.textSecondary, fontSize: fontSizes.sm }}>
                Já tem conta?{' '}
              </Text>
              <Link href="/(auth)/login" asChild>
                <TouchableOpacity>
                  <Text style={{ color: colors.primary, fontWeight: '700', fontSize: fontSizes.sm }}>
                    Entrar
                  </Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: { flexGrow: 1, paddingTop: 16 },
  backBtn: { width: 40, height: 40, justifyContent: 'center', marginBottom: 16 },
  title: { fontWeight: '800', marginBottom: 6 },
  subtitle: { marginBottom: 8 },
  loginRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
});
