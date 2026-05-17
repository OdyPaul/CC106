import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import HistoryScreen from '../app/screens/HistoryScreen';
import LandingScreen from '../app/screens/LandingScreen';
import LoginScreen from '../app/screens/LoginScreen';
import ProfileScreen from '../app/screens/ProfileScreen';
import RegisterScreen from '../app/screens/RegisterScreen';
import RequestScreen from '../app/screens/RequestScreen';
import TicketScreen from '../app/screens/TicketScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const MainTabs = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: '#047857',
      tabBarInactiveTintColor: '#94a3b8',
      tabBarStyle: {
        height: 68,
        paddingBottom: 10,
        paddingTop: 8,
        borderTopColor: '#e2e8f0'
      },
      tabBarIcon: ({ color, size }) => {
        const icons = {
          Request: 'ticket-outline',
          History: 'time-outline',
          Profile: 'person-circle-outline'
        };
        return <Ionicons name={icons[route.name]} color={color} size={size} />;
      }
    })}
  >
    <Tab.Screen name="Request" component={RequestScreen} />
    <Tab.Screen name="History" component={HistoryScreen} />
    <Tab.Screen name="Profile" component={ProfileScreen} />
  </Tab.Navigator>
);

export default function RootNavigator() {
  const { loading, isReadyForApp } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8fafc' }}>
        <ActivityIndicator size="large" color="#047857" />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isReadyForApp ? (
        <>
          <Stack.Screen name="MainTabs" component={MainTabs} />
          <Stack.Screen name="Ticket" component={TicketScreen} />
        </>
      ) : (
        <>
          <Stack.Screen name="Landing" component={LandingScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}

