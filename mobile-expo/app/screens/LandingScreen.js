import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import PrimaryButton from '../../components/PrimaryButton';
import Screen from '../../components/Screen';
import { useAuth } from '../../context/AuthContext';

export default function LandingScreen({ navigation }) {
  const { continueAsGuest } = useAuth();

  const handleGuest = async () => {
    await continueAsGuest();
  };

  return (
    <Screen>
      <View style={styles.container}>
        <View style={styles.brand}>
          <View style={styles.logo}>
            <Ionicons name="school-outline" size={42} color="#ffffff" />
          </View>
          <Text style={styles.title}>Registrar Queue</Text>
          <Text style={styles.subtitle}>Request documents and track your queue ticket live.</Text>
        </View>

        <View style={styles.actions}>
          <PrimaryButton title="Login" onPress={() => navigation.navigate('Login')} />
          <PrimaryButton title="Register" variant="secondary" onPress={() => navigation.navigate('Register')} />
          <PrimaryButton title="Continue as Guest" variant="ghost" onPress={handleGuest} />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'space-between'
  },
  brand: {
    flex: 1,
    justifyContent: 'center'
  },
  logo: {
    width: 86,
    height: 86,
    borderRadius: 24,
    backgroundColor: '#047857',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24
  },
  title: {
    color: '#0f172a',
    fontSize: 38,
    fontWeight: '900'
  },
  subtitle: {
    marginTop: 12,
    color: '#64748b',
    fontSize: 18,
    lineHeight: 27
  },
  actions: {
    gap: 12
  }
});

