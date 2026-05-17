import { useCallback, useEffect, useState } from 'react';
import { useSocket } from '../context/SocketContext.jsx';
import api from '../services/api.js';

export const useQueues = (status) => {
  const { socket } = useSocket();
  const [queues, setQueues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchQueues = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const { data } = await api.get('/queues', {
        params: {
          status,
          limit: 200
        }
      });
      setQueues(data.queues);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, [status]);

  useEffect(() => {
    fetchQueues();
  }, [fetchQueues]);

  useEffect(() => {
    if (!socket) {
      return undefined;
    }

    socket.on('queues:updated', fetchQueues);
    return () => socket.off('queues:updated', fetchQueues);
  }, [socket, fetchQueues]);

  return { queues, loading, error, refetch: fetchQueues };
};

