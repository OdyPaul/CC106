import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import { clearAuth, getGuestMode, getStoredUser, getToken, saveAuth, setGuestMode } from '../storage/authStorage';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [guest, setGuest] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSession = async () => {
      const [storedToken, storedUser, storedGuest] = await Promise.all([getToken(), getStoredUser(), getGuestMode()]);
      setToken(storedToken);
      setUser(storedUser);
      setGuest(Boolean(storedGuest && !storedToken));
      setLoading(false);
    };

    loadSession();
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    await saveAuth(data);
    setToken(data.token);
    setUser(data.user);
    setGuest(false);
  };

  const register = async ({ name, email, password, studentNumber }) => {
    const { data } = await api.post('/auth/register', { name, email, password, studentNumber });
    await saveAuth(data);
    setToken(data.token);
    setUser(data.user);
    setGuest(false);
  };

  const continueAsGuest = async () => {
    await clearAuth();
    await setGuestMode(true);
    setToken(null);
    setUser(null);
    setGuest(true);
  };

  const logout = async () => {
    await clearAuth();
    setToken(null);
    setUser(null);
    setGuest(false);
  };

  const value = useMemo(
    () => ({
      token,
      user,
      guest,
      loading,
      login,
      register,
      continueAsGuest,
      logout,
      isSignedIn: Boolean(token && user),
      isReadyForApp: Boolean((token && user) || guest)
    }),
    [token, user, guest, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

