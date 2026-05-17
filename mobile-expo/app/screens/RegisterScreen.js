import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import PrimaryButton from '../../components/PrimaryButton';
import Screen from '../../components/Screen';
import TextField from '../../components/TextField';
import { useAuth } from '../../context/AuthContext';

export default function RegisterScreen() {
  const { register } = useAuth();
  const [form, setForm] = useState({
    name: '',
    email: '',
    studentNumber: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleRegister = async () => {
    setLoading(true);
    try {
      await register(form);
    } catch (error) {
      Alert.alert('Registration failed', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <View>
            <Text style={styles.title}>Create account</Text>
            <Text style={styles.subtitle}>Your tickets will sync to the registrar database.</Text>
          </View>

          <View style={styles.form}>
            <TextField label="Full Name" value={form.name} onChangeText={(value) => updateField('name', value)} />
            <TextField
              label="Email"
              value={form.email}
              onChangeText={(value) => updateField('email', value)}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <TextField label="Student Number" value={form.studentNumber} onChangeText={(value) => updateField('studentNumber', value)} />
            <TextField label="Password" value={form.password} onChangeText={(value) => updateField('password', value)} secureTextEntry />
            <PrimaryButton
              title="Register"
              loading={loading}
              onPress={handleRegister}
              disabled={!form.name || !form.email || !form.studentNumber || !form.password}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1
  },
  container: {
    flexGrow: 1,
    padding: 24,
    justifyContent: 'center'
  },
  title: {
    color: '#0f172a',
    fontSize: 34,
    fontWeight: '900'
  },
  subtitle: {
    color: '#64748b',
    fontSize: 16,
    marginTop: 8
  },
  form: {
    marginTop: 28,
    gap: 16
  }
});

