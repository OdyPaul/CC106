import { RefreshControl, ScrollView, StyleSheet, Text } from 'react-native';
import EmptyState from '../../components/EmptyState';
import QueueCard from '../../components/QueueCard';
import Screen from '../../components/Screen';
import { useQueue } from '../../context/QueueContext';

export default function HistoryScreen() {
  const { history, loadingHistory, loadHistory } = useQueue();

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={styles.container}
        refreshControl={<RefreshControl refreshing={loadingHistory} onRefresh={loadHistory} tintColor="#047857" />}
      >
        <Text style={styles.title}>Queue History</Text>
        <Text style={styles.subtitle}>Local tickets are saved on this device and synced when you are logged in.</Text>

        {history.length ? (
          history.map((queue) => <QueueCard key={queue._id || queue.queueNumber} queue={queue} />)
        ) : (
          <EmptyState title="No tickets yet" message="Your queue requests will appear after generating a ticket." />
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 14
  },
  title: {
    color: '#0f172a',
    fontSize: 30,
    fontWeight: '900'
  },
  subtitle: {
    color: '#64748b',
    lineHeight: 22,
    marginBottom: 8
  }
});

