import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

export default function PrimaryButton({ title, onPress, loading, variant = 'primary', disabled }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.button,
        variant === 'secondary' && styles.secondary,
        variant === 'ghost' && styles.ghost,
        (pressed || disabled || loading) && styles.pressed
      ]}
    >
      {loading ? <ActivityIndicator color={variant === 'primary' ? '#ffffff' : '#047857'} /> : <Text style={[styles.text, variant !== 'primary' && styles.secondaryText]}>{title}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    borderRadius: 16,
    backgroundColor: '#047857',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18
  },
  secondary: {
    backgroundColor: '#ecfdf5',
    borderWidth: 1,
    borderColor: '#bbf7d0'
  },
  ghost: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0'
  },
  pressed: {
    opacity: 0.72
  },
  text: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '800'
  },
  secondaryText: {
    color: '#047857'
  }
});

