import { StyleSheet, Text, View } from 'react-native';
import Card from './Card';
import StatusBadge from './StatusBadge';

const formatDate = (value) =>
  value
    ? new Intl.DateTimeFormat('en-PH', {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit'
      }).format(new Date(value))
    : '';

export default function QueueCard({ queue }) {
  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.number}>{queue.queueNumber}</Text>
        <StatusBadge status={queue.status} />
      </View>
      <Text style={styles.service}>{queue.serviceCode} - {queue.serviceName}</Text>
      <Text style={styles.meta}>{queue.studentName}</Text>
      <Text style={styles.date}>{formatDate(queue.createdAt)}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 8
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    alignItems: 'center'
  },
  number: {
    color: '#0f172a',
    fontSize: 24,
    fontWeight: '900'
  },
  service: {
    color: '#334155',
    fontWeight: '800'
  },
  meta: {
    color: '#64748b'
  },
  date: {
    color: '#94a3b8',
    fontSize: 12
  }
});

