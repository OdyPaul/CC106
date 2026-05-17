import { Alert, StyleSheet, Text, View } from 'react-native';
import Card from '../../components/Card';
import PrimaryButton from '../../components/PrimaryButton';
import Screen from '../../components/Screen';
import { useAuth } from '../../context/AuthContext';
import { API_BASE_URL } from '../../services/config';

export default function ProfileScreen() {
  const { user, guest, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <Screen>
      <View style={styles.container}>
        <View>
          <Text style={styles.title}>Profile</Text>
          <Text style={styles.subtitle}>{guest ? 'Guest session' : 'Signed in account'}</Text>
        </View>

        <Card style={styles.card}>
          <Text style={styles.name}>{user?.name || 'Guest Student'}</Text>
          <Text style={styles.meta}>{user?.email || 'Local device history only'}</Text>
          <Text style={styles.meta}>{user?.studentNumber || 'No student number saved'}</Text>
        </Card>

        <Card style={styles.card}>
          <Text style={styles.sectionTitle}>Backend</Text>
          <Text style={styles.endpoint}>{API_BASE_URL}</Text>
        </Card>

        <PrimaryButton
          title={guest ? 'Exit Guest Mode' : 'Logout'}
          variant="ghost"
          onPress={() => {
            Alert.alert('End session', 'Do you want to return to the landing screen?', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Continue', onPress: handleLogout }
            ]);
          }}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 18
  },
  title: {
    color: '#0f172a',
    fontSize: 30,
    fontWeight: '900'
  },
  subtitle: {
    color: '#64748b',
    marginTop: 6
  },
  card: {
    gap: 8
  },
  name: {
    color: '#0f172a',
    fontSize: 24,
    fontWeight: '900'
  },
  meta: {
    color: '#64748b',
    fontSize: 15
  },
  sectionTitle: {
    color: '#0f172a',
    fontWeight: '900',
    fontSize: 18
  },
  endpoint: {
    color: '#047857',
    fontWeight: '800'
  }
});

