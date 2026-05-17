import { StyleSheet, Text } from 'react-native';

const colors = {
  waiting: { bg: '#fef3c7', text: '#92400e' },
  called: { bg: '#cffafe', text: '#155e75' },
  serving: { bg: '#dcfce7', text: '#166534' },
  completed: { bg: '#d1fae5', text: '#065f46' },
  cancelled: { bg: '#ffe4e6', text: '#9f1239' }
};

export default function StatusBadge({ status }) {
  const color = colors[status] || colors.waiting;
  return <Text style={[styles.badge, { backgroundColor: color.bg, color: color.text }]}>{status}</Text>;
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    overflow: 'hidden',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'capitalize'
  }
});

