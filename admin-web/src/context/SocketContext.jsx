import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { createSocket } from '../socket/socket.js';
import { useAuth } from './AuthContext.jsx';

const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
  const { user, token } = useAuth();
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    if (!token) {
      return undefined;
    }

    const nextSocket = createSocket();
    setSocket(nextSocket);

    nextSocket.on('connect', () => {
      if (user?.role === 'admin') {
        nextSocket.emit('join:admin');
      }
    });

    return () => {
      nextSocket.disconnect();
      setSocket(null);
    };
  }, [token, user?.role]);

  const value = useMemo(() => ({ socket }), [socket]);

  return <SocketContext.Provider value={value}>{children}</SocketContext.Provider>;
};

export const useSocket = () => useContext(SocketContext);

