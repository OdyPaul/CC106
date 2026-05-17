import { Pressable, StyleSheet, Text } from 'react-native';

export default function ServiceCard({ service, selected, onPress }) {
  return (
    <Pressable onPress={onPress} style={[styles.card, selected && styles.selected]}>
      <Text style={[styles.code, selected && styles.selectedText]}>{service.code}</Text>
      <Text style={[styles.name, selected && styles.selectedText]}>{service.name}</Text>
      <Text style={[styles.description, selected && styles.selectedMuted]} numberOfLines={2}>
        {service.description}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    minHeight: 154,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    backgroundColor: '#ffffff',
    padding: 16,
    justifyContent: 'space-between'
  },
  selected: {
    borderColor: '#047857',
    backgroundColor: '#047857'
  },
  code: {
    color: '#047857',
    fontSize: 24,
    fontWeight: '900'
  },
  name: {
    color: '#0f172a',
    fontWeight: '900',
    marginTop: 8
  },
  description: {
    color: '#64748b',
    lineHeight: 18,
    marginTop: 8,
    fontSize: 12
  },
  selectedText: {
    color: '#ffffff'
  },
  selectedMuted: {
    color: '#d1fae5'
  }
});

