import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import Card from '../../components/Card';
import PrimaryButton from '../../components/PrimaryButton';
import Screen from '../../components/Screen';
import StatusBadge from '../../components/StatusBadge';
import { useQueue } from '../../context/QueueContext';

export default function TicketScreen({ route, navigation }) {
  const initialQueue = route.params?.queue;
  const { history } = useQueue();
  const queue = history.find((item) => item.queueNumber === initialQueue?.queueNumber) || initialQueue;

  return (
    <Screen>
      <View style={styles.container}>
        <View style={styles.hero}>
          <View style={styles.icon}>
            <Ionicons name="ticket-outline" color="#ffffff" size={42} />
          </View>
          <Text style={styles.label}>Queue Ticket</Text>
          <Text style={styles.number}>{queue?.queueNumber}</Text>
          <StatusBadge status={queue?.status || 'waiting'} />
        </View>

        <Card style={styles.details}>
          <Text style={styles.heading}>Request details</Text>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Service</Text>
            <Text style={styles.rowValue}>{queue?.serviceCode} - {queue?.serviceName}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Student</Text>
            <Text style={styles.rowValue}>{queue?.studentName}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Student No.</Text>
            <Text style={styles.rowValue}>{queue?.studentNumber || 'N/A'}</Text>
          </View>
          {queue?.graduateType && (
            <View style={styles.row}>
              <Text style={styles.rowLabel}>TOR Type</Text>
              <Text style={styles.rowValue}>{queue.graduateType}</Text>
            </View>
          )}
        </Card>

        <View style={styles.actions}>
          <PrimaryButton title="Back to Request" onPress={() => navigation.navigate('MainTabs', { screen: 'Request' })} />
          <PrimaryButton title="View History" variant="ghost" onPress={() => navigation.navigate('MainTabs', { screen: 'History' })} />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'space-between'
  },
  hero: {
    alignItems: 'center',
    marginTop: 30,
    gap: 14
  },
  icon: {
    width: 82,
    height: 82,
    borderRadius: 24,
    backgroundColor: '#047857',
    alignItems: 'center',
    justifyContent: 'center'
  },
  label: {
    color: '#64748b',
    fontWeight: '900',
    textTransform: 'uppercase'
  },
  number: {
    color: '#0f172a',
    fontSize: 56,
    fontWeight: '900'
  },
  details: {
    gap: 14
  },
  heading: {
    color: '#0f172a',
    fontSize: 18,
    fontWeight: '900'
  },
  row: {
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingTop: 12,
    gap: 4
  },
  rowLabel: {
    color: '#94a3b8',
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase'
  },
  rowValue: {
    color: '#334155',
    fontSize: 16,
    fontWeight: '800'
  },
  actions: {
    gap: 12
  }
});

