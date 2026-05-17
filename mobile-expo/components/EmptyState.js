import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

export default function EmptyState({ title, message }) {
  return (
    <View style={styles.wrapper}>
      <Ionicons name="file-tray-outline" size={38} color="#94a3b8" />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28,
    backgroundColor: '#ffffff',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#e2e8f0'
  },
  title: {
    marginTop: 12,
    color: '#0f172a',
    fontSize: 17,
    fontWeight: '900'
  },
  message: {
    marginTop: 6,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 20
  }
});

