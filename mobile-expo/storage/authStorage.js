import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = 'registrar_mobile_token';
const USER_KEY = 'registrar_mobile_user';
const GUEST_KEY = 'registrar_mobile_guest';

export const getToken = () => AsyncStorage.getItem(TOKEN_KEY);

export const getStoredUser = async () => {
  const raw = await AsyncStorage.getItem(USER_KEY);
  return raw ? JSON.parse(raw) : null;
};

export const saveAuth = async ({ token, user }) => {
  await AsyncStorage.multiSet([
    [TOKEN_KEY, token],
    [USER_KEY, JSON.stringify(user)],
    [GUEST_KEY, 'false']
  ]);
};

export const clearAuth = async () => {
  await AsyncStorage.multiRemove([TOKEN_KEY, USER_KEY, GUEST_KEY]);
};

export const setGuestMode = async (enabled) => {
  await AsyncStorage.setItem(GUEST_KEY, enabled ? 'true' : 'false');
};

export const getGuestMode = async () => {
  const value = await AsyncStorage.getItem(GUEST_KEY);
  return value === 'true';
};

