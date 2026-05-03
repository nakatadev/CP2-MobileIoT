const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email) {
  if (!email || !email.trim()) return 'O e-mail é obrigatório.';
  if (!EMAIL_REGEX.test(email.trim())) return 'Formato de e-mail inválido.';
  return null;
}

export function validatePassword(password) {
  if (!password) return 'A senha é obrigatória.';
  if (password.length < 6) return 'A senha precisa ter pelo menos 6 caracteres.';
  return null;
}

export function validateName(name) {
  if (!name || !name.trim()) return 'O nome completo é obrigatório.';
  if (name.trim().length < 3) return 'Informe seu nome completo.';
  if (!name.trim().includes(' ')) return 'Informe nome e sobrenome.';
  return null;
}

export function validateConfirmPassword(password, confirm) {
  if (!confirm) return 'Confirme sua senha.';
  if (password !== confirm) return 'As senhas não coincidem.';
  return null;
}

export function validateRequired(value, fieldLabel = 'Este campo') {
  if (!value || !String(value).trim()) return `${fieldLabel} é obrigatório.`;
  return null;
}
