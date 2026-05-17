import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import { getLocalQueues, mergeQueues, saveLocalQueues, upsertLocalQueue } from '../storage/queueStorage';
import { useAuth } from './AuthContext';
import { useSocket } from './SocketContext';

const QueueContext = createContext(null);

export const QueueProvider = ({ children }) => {
  const { isSignedIn, isReadyForApp } = useAuth();
  const { socket } = useSocket();
  const [history, setHistory] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);

  const loadHistory = useCallback(async () => {
    if (!isReadyForApp) {
      return;
    }

    setLoadingHistory(true);
    const localQueues = await getLocalQueues();
    let nextHistory = localQueues;

    if (isSignedIn) {
      const { data } = await api.get('/queues/my');
      nextHistory = mergeQueues(localQueues, data.queues);
      await saveLocalQueues(nextHistory);
    }

    setHistory(nextHistory);
    setLoadingHistory(false);
  }, [isReadyForApp, isSignedIn]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  useEffect(() => {
    if (!socket) {
      return undefined;
    }

    const updateQueue = async (queue) => {
      if (!queue?.queueNumber) {
        return;
      }

      setHistory((current) => {
        const exists = current.some((item) => item.queueNumber === queue.queueNumber || item._id === queue._id);
        if (!exists) {
          return current;
        }

        const next = current.map((item) =>
          item.queueNumber === queue.queueNumber || item._id === queue._id ? { ...item, ...queue } : item
        );
        saveLocalQueues(next);
        return next;
      });
    };

    socket.on('queue:called', updateQueue);
    socket.on('queue:serving', updateQueue);
    socket.on('queue:completed', updateQueue);
    socket.on('queue:cancelled', updateQueue);

    return () => {
      socket.off('queue:called', updateQueue);
      socket.off('queue:serving', updateQueue);
      socket.off('queue:completed', updateQueue);
      socket.off('queue:cancelled', updateQueue);
    };
  }, [socket]);

  const requestQueue = async (payload) => {
    const { data } = await api.post('/queues', payload);
    const nextHistory = await upsertLocalQueue(data.queue);
    setHistory(nextHistory);
    return data.queue;
  };

  const value = useMemo(
    () => ({
      history,
      loadingHistory,
      loadHistory,
      requestQueue
    }),
    [history, loadingHistory, loadHistory]
  );

  return <QueueContext.Provider value={value}>{children}</QueueContext.Provider>;
};

export const useQueue = () => useContext(QueueContext);

