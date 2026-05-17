import { useState } from 'react';
import QueueTable from '../components/QueueTable.jsx';
import { useQueues } from '../hooks/useQueues.js';
import api from '../services/api.js';

const tabs = [
  { label: 'Waiting Queue', value: 'waiting' },
  { label: 'Now Serving', value: 'now' },
  { label: 'Completed', value: 'completed' },
  { label: 'Cancelled', value: 'cancelled' }
];

export default function QueueManagementPage() {
  const [activeTab, setActiveTab] = useState('waiting');
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [error, setError] = useState('');
  const { queues, loading, refetch } = useQueues(activeTab);

  const handleAction = async (queue, action) => {
    setActionLoadingId(queue._id);
    setError('');

    try {
      await api.patch(`/queues/${queue._id}/${action}`);
      await refetch();
    } catch (actionError) {
      setError(actionError.message);
    } finally {
      setActionLoadingId(null);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Queue Management</h1>
          <p className="mt-1 text-sm text-white/50">Call, serve, complete, or cancel requests in real time.</p>
        </div>
      </div>

      {error && <div className="rounded-md border border-rose-300/20 bg-rose-300/10 px-4 py-3 text-sm text-rose-100">{error}</div>}

      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            type="button"
            onClick={() => setActiveTab(tab.value)}
            className={`rounded-md px-4 py-2 text-sm font-bold transition ${
              activeTab === tab.value ? 'bg-white text-coal' : 'border border-white/10 text-white/65 hover:bg-white/10 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <QueueTable queues={queues} loading={loading} onAction={handleAction} actionLoadingId={actionLoadingId} />
    </div>
  );
}
