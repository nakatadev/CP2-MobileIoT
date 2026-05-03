import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  Animated,
  Image,
} from 'react-native';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import Input from '../../components/Input';
import Button from '../../components/Button';
import Toast from '../../components/Toast';
import { validateEmail, validatePassword } from '../../utils/validators';

export default function LoginScreen() {
  const { login } = useAuth();
  const { colors, fontSizes, spacing } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' });
  const shake = useRef(new Animated.Value(0)).current;

  const validate = () => {
    const e = {};
    const emailErr = validateEmail(email);
    const passErr = validatePassword(password);
    if (emailErr) e.email = emailErr;
    if (passErr) e.password = passErr;
    return e;
  };

  const liveErrors = validate();
  const hasErrors = Object.keys(liveErrors).length > 0;

  const triggerShake = () => {
    Animated.sequence([
      Animated.timing(shake, { toValue: 10, duration: 60, useNativeDriver: true }),
      Animated.timing(shake, { toValue: -10, duration: 60, useNativeDriver: true }),
      Animated.timing(shake, { toValue: 8, duration: 60, useNativeDriver: true }),
      Animated.timing(shake, { toValue: -8, duration: 60, useNativeDriver: true }),
      Animated.timing(shake, { toValue: 0, duration: 60, useNativeDriver: true }),
    ]).start();
  };

  const onSubmit = async () => {
    setTouched({ email: true, password: true });
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) {
      triggerShake();
      return;
    }
    setSubmitting(true);
    const result = await login({ email, password });
    setSubmitting(false);
    if (!result.ok) {
      triggerShake();
      setToast({ visible: true, message: result.message, type: 'error' });
    }
  };

  const showError = (key) => (touched[key] ? liveErrors[key] : undefined);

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
          <Animated.View style={{ transform: [{ translateX: shake }] }}>
            <View style={[styles.logoWrap, { backgroundColor: colors.primary }]}>
              <Text style={styles.logoText}>FIAP</Text>
            </View>
            <Text style={[styles.title, { color: colors.text, fontSize: fontSizes.xxl }]}>
              Bem-vindo de volta
            </Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary, fontSize: fontSizes.md }]}>
              Entre com sua conta para continuar
            </Text>

            <View style={{ marginTop: spacing.xl }}>
              <Input
                label="E-mail"
                placeholder="seu@email.com"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                icon="mail-outline"
                error={showError('email')}
                onBlur={() => setTouched((t) => ({ ...t, email: true }))}
              />
              <Input
                label="Senha"
                placeholder="Mínimo de 6 caracteres"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                icon="lock-closed-outline"
                error={showError('password')}
                onBlur={() => setTouched((t) => ({ ...t, password: true }))}
              />

              <Button
                title="Entrar"
                onPress={onSubmit}
                loading={submitting}
                disabled={hasErrors && Object.keys(touched).length > 0}
              />

              <View style={styles.signupRow}>
                <Text style={{ color: colors.textSecondary, fontSize: fontSizes.sm }}>
                  Não tem conta?{' '}
                </Text>
                <Link href="/(auth)/cadastro" asChild>
                  <TouchableOpacity>
                    <Text style={{ color: colors.primary, fontWeight: '700', fontSize: fontSizes.sm }}>
                      Cadastre-se
                    </Text>
                  </TouchableOpacity>
                </Link>
              </View>
            </View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: { flexGrow: 1, justifyContent: 'center' },
  logoWrap: {
    width: 72,
    height: 72,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  logoText: { color: '#FFF', fontSize: 22, fontWeight: '900', letterSpacing: 1 },
  title: { fontWeight: '800', marginBottom: 6 },
  subtitle: { marginBottom: 8 },
  signupRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
});
