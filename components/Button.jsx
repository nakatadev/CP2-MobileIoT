import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function Button({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  icon = null,
  fullWidth = true,
  size = 'md',
}) {
  const { colors, radii, fontSizes, spacing } = useTheme();

  const heights = { sm: 40, md: 52, lg: 60 };
  const fonts = { sm: fontSizes.sm, md: fontSizes.md, lg: fontSizes.lg };

  const variants = {
    primary: {
      backgroundColor: disabled ? colors.border : colors.primary,
      borderWidth: 0,
      textColor: '#FFFFFF',
    },
    secondary: {
      backgroundColor: 'transparent',
      borderWidth: 1.5,
      borderColor: disabled ? colors.border : colors.primary,
      textColor: disabled ? colors.textMuted : colors.primary,
    },
    ghost: {
      backgroundColor: 'transparent',
      borderWidth: 0,
      textColor: disabled ? colors.textMuted : colors.text,
    },
    danger: {
      backgroundColor: disabled ? colors.border : colors.error,
      borderWidth: 0,
      textColor: '#FFFFFF',
    },
  };

  const v = variants[variant] || variants.primary;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.btn,
        {
          backgroundColor: v.backgroundColor,
          borderWidth: v.borderWidth,
          borderColor: v.borderColor,
          height: heights[size],
          borderRadius: radii.md,
          paddingHorizontal: spacing.lg,
          alignSelf: fullWidth ? 'stretch' : 'flex-start',
          opacity: disabled ? 0.7 : 1,
        },
      ]}
    >
      {loading ? (
        <ActivityIndicator color={v.textColor} />
      ) : (
        <View style={styles.content}>
          {icon ? <View style={{ marginRight: spacing.sm }}>{icon}</View> : null}
          <Text style={{ color: v.textColor, fontWeight: '700', fontSize: fonts[size] }}>
            {title}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: { alignItems: 'center', justifyContent: 'center' },
  content: { flexDirection: 'row', alignItems: 'center' },
});
