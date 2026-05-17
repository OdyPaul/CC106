import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from '../context/AuthContext';
import { QueueProvider } from '../context/QueueContext';
import { SocketProvider } from '../context/SocketContext';
import RootNavigator from '../navigation/RootNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <SocketProvider>
          <QueueProvider>
            <NavigationContainer>
              <StatusBar style="dark" />
              <RootNavigator />
            </NavigationContainer>
          </QueueProvider>
        </SocketProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

