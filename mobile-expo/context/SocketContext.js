import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { createSocket } from '../services/socket';
import { useAuth } from './AuthContext';

const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
  const { isReadyForApp, user } = useAuth();
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    if (!isReadyForApp) {
      return undefined;
    }

    const nextSocket = createSocket();
    setSocket(nextSocket);

    nextSocket.on('connect', () => {
      if (user?._id || user?.id) {
        nextSocket.emit('join:user', user._id || user.id);
      }
    });

    return () => {
      nextSocket.disconnect();
      setSocket(null);
    };
  }, [isReadyForApp, user?._id, user?.id]);

  const value = useMemo(() => ({ socket }), [socket]);

  return <SocketContext.Provider value={value}>{children}</SocketContext.Provider>;
};

export const useSocket = () => useContext(SocketContext);

