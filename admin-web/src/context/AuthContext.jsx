import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../services/api.js';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('registrar_admin_token'));
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('registrar_admin_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(Boolean(token));

  useEffect(() => {
    const loadUser = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const { data } = await api.get('/auth/me');

        if (data.user.role !== 'admin') {
          throw new Error('This dashboard is for admin accounts only');
        }

        setUser(data.user);
        localStorage.setItem('registrar_admin_user', JSON.stringify(data.user));
      } catch (_error) {
        localStorage.removeItem('registrar_admin_token');
        localStorage.removeItem('registrar_admin_user');
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, [token]);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });

    if (data.user.role !== 'admin') {
      throw new Error('This dashboard is for admin accounts only');
    }

    localStorage.setItem('registrar_admin_token', data.token);
    localStorage.setItem('registrar_admin_user', JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem('registrar_admin_token');
    localStorage.removeItem('registrar_admin_user');
    setToken(null);
    setUser(null);
  };

  const value = useMemo(
    () => ({
      token,
      user,
      loading,
      login,
      logout,
      isAuthenticated: Boolean(token && user)
    }),
    [token, user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

