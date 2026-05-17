import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Card from '../../components/Card';
import PrimaryButton from '../../components/PrimaryButton';
import Screen from '../../components/Screen';
import ServiceCard from '../../components/ServiceCard';
import TextField from '../../components/TextField';
import { useAuth } from '../../context/AuthContext';
import { useQueue } from '../../context/QueueContext';
import api from '../../services/api';

const graduateTypes = ['Candidate', 'Undergraduate', 'Graduate', 'PhD'];

export default function RequestScreen({ navigation }) {
  const { user, isSignedIn } = useAuth();
  const { requestQueue } = useQueue();
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [studentName, setStudentName] = useState('');
  const [studentNumber, setStudentNumber] = useState('');
  const [torGraduate, setTorGraduate] = useState(false);
  const [graduateType, setGraduateType] = useState('');
  const [loadingServices, setLoadingServices] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const loadServices = async () => {
      try {
        const { data } = await api.get('/services');
        setServices(data.services);
        setSelectedService(data.services[0] || null);
      } catch (error) {
        Alert.alert('Unable to load services', error.message);
      } finally {
        setLoadingServices(false);
      }
    };

    loadServices();
  }, []);

  const submitRequest = async () => {
    if (!selectedService) {
      Alert.alert('Choose a service', 'Select one registrar service before requesting a queue ticket.');
      return;
    }

    if (!isSignedIn && !studentName.trim()) {
      Alert.alert('Student name required', 'Guests need to provide a name for the queue ticket.');
      return;
    }

    if (selectedService.code === 'TOR' && torGraduate && !graduateType) {
      Alert.alert('Graduate type required', 'Select the TOR graduate type for this request.');
      return;
    }

    setSubmitting(true);
    try {
      const queue = await requestQueue({
        serviceId: selectedService._id,
        serviceCode: selectedService.code,
        studentName: isSignedIn ? user.name : studentName,
        studentNumber: isSignedIn ? user.studentNumber : studentNumber,
        torGraduate,
        graduateType
      });

      navigation.navigate('Ticket', { queue });
      setStudentName('');
      setStudentNumber('');
      setTorGraduate(false);
      setGraduateType('');
    } catch (error) {
      Alert.alert('Request failed', error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>Queue request</Text>
          <Text style={styles.title}>Choose a registrar service</Text>
        </View>

        {loadingServices ? (
          <View style={styles.loader}>
            <ActivityIndicator color="#047857" />
          </View>
        ) : (
          <View style={styles.serviceGrid}>
            {services.map((service) => (
              <ServiceCard
                key={service._id}
                service={service}
                selected={selectedService?._id === service._id}
                onPress={() => {
                  setSelectedService(service);
                  setTorGraduate(false);
                  setGraduateType('');
                }}
              />
            ))}
          </View>
        )}

        {!isSignedIn ? (
          <Card style={styles.section}>
            <Text style={styles.sectionTitle}>Guest details</Text>
            <TextField label="Student Name" value={studentName} onChangeText={setStudentName} />
            <TextField label="Student Number" value={studentNumber} onChangeText={setStudentNumber} placeholder="Optional" />
          </Card>
        ) : (
          <Card style={styles.section}>
            <Text style={styles.sectionTitle}>Student details</Text>
            <Text style={styles.studentName}>{user.name}</Text>
            <Text style={styles.muted}>{user.studentNumber}</Text>
          </Card>
        )}

        {selectedService?.code === 'TOR' && (
          <Card style={styles.section}>
            <Text style={styles.sectionTitle}>TOR details</Text>
            <Text style={styles.label}>Graduate?</Text>
            <View style={styles.segment}>
              {[
                { label: 'Yes', value: true },
                { label: 'No', value: false }
              ].map((item) => (
                <Pressable
                  key={item.label}
                  onPress={() => {
                    setTorGraduate(item.value);
                    if (!item.value) {
                      setGraduateType('');
                    }
                  }}
                  style={[styles.segmentButton, torGraduate === item.value && styles.segmentSelected]}
                >
                  <Text style={[styles.segmentText, torGraduate === item.value && styles.segmentTextSelected]}>{item.label}</Text>
                </Pressable>
              ))}
            </View>

            {torGraduate && (
              <View style={styles.typeGrid}>
                {graduateTypes.map((type) => (
                  <Pressable
                    key={type}
                    onPress={() => setGraduateType(type)}
                    style={[styles.typeButton, graduateType === type && styles.typeSelected]}
                  >
                    <Text style={[styles.typeText, graduateType === type && styles.typeTextSelected]}>{type}</Text>
                  </Pressable>
                ))}
              </View>
            )}
          </Card>
        )}

        <PrimaryButton title="Generate Queue Ticket" loading={submitting} onPress={submitRequest} disabled={!selectedService} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 18
  },
  header: {
    gap: 6
  },
  eyebrow: {
    color: '#047857',
    fontSize: 13,
    fontWeight: '900',
    textTransform: 'uppercase'
  },
  title: {
    color: '#0f172a',
    fontSize: 30,
    fontWeight: '900'
  },
  loader: {
    minHeight: 120,
    justifyContent: 'center'
  },
  serviceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14
  },
  section: {
    gap: 14
  },
  sectionTitle: {
    color: '#0f172a',
    fontSize: 18,
    fontWeight: '900'
  },
  studentName: {
    color: '#0f172a',
    fontSize: 20,
    fontWeight: '900'
  },
  muted: {
    color: '#64748b'
  },
  label: {
    color: '#334155',
    fontWeight: '900'
  },
  segment: {
    flexDirection: 'row',
    gap: 10
  },
  segmentButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff'
  },
  segmentSelected: {
    backgroundColor: '#047857',
    borderColor: '#047857'
  },
  segmentText: {
    color: '#334155',
    fontWeight: '900'
  },
  segmentTextSelected: {
    color: '#ffffff'
  },
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10
  },
  typeButton: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#ffffff'
  },
  typeSelected: {
    backgroundColor: '#ecfdf5',
    borderColor: '#047857'
  },
  typeText: {
    color: '#334155',
    fontWeight: '800'
  },
  typeTextSelected: {
    color: '#047857'
  }
});

