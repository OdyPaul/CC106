import { useEffect, useState } from 'react';
import QueueTable from '../components/QueueTable.jsx';
import api from '../services/api.js';

export default function QueueHistoryPage() {
  const [queues, setQueues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHistory = async () => {
      const { data } = await api.get('/queues', {
        params: {
          status: 'all',
          limit: 200
        }
      });
      setQueues(data.queues);
      setLoading(false);
    };

    loadHistory();
  }, []);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Queue History</h1>
        <p className="mt-1 text-sm text-white/50">Recent queue activity across all services and statuses.</p>
      </div>
      <QueueTable queues={queues} loading={loading} onAction={() => {}} showActions={false} />
    </div>
  );
}
