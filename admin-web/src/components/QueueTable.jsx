import { BellRing, CheckCircle2, PlayCircle, XCircle } from 'lucide-react';
import EmptyState from './EmptyState.jsx';
import LoadingSpinner from './LoadingSpinner.jsx';
import StatusBadge from './StatusBadge.jsx';

const formatDate = (value) =>
  value
    ? new Intl.DateTimeFormat('en-PH', {
        dateStyle: 'medium',
        timeStyle: 'short'
      }).format(new Date(value))
    : '-';

const ActionButton = ({ icon: Icon, label, onClick, tone = 'white' }) => {
  const tones = {
    white: 'border-white/10 text-white/72 hover:bg-white/10 hover:text-white',
    cyan: 'border-cyan-300/20 text-cyan-100 hover:bg-cyan-300/15',
    emerald: 'border-emerald-300/20 text-emerald-100 hover:bg-emerald-300/15',
    rose: 'border-rose-300/20 text-rose-100 hover:bg-rose-300/15'
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-md border px-3 py-2 text-xs font-semibold transition ${tones[tone]}`}
    >
      <Icon className="h-4 w-4" />
      {label}
    </button>
  );
};

export default function QueueTable({ queues, loading, onAction, actionLoadingId, showActions = true }) {
  if (loading) {
    return (
      <div className="glass flex min-h-72 items-center justify-center rounded-lg">
        <LoadingSpinner label="Loading queues" />
      </div>
    );
  }

  if (!queues.length) {
    return <EmptyState title="No queue records" message="Queue items for this tab will appear here." />;
  }

  return (
    <div className="glass overflow-hidden rounded-lg">
      <div className="overflow-x-auto scrollbar-thin">
        <table className="min-w-full divide-y divide-white/10">
          <thead className="bg-white/5">
            <tr>
              {[
                'Queue Number',
                'Student Name',
                'Student Number',
                'Service',
                'Status',
                'Requested At',
                'Processed By',
                ...(showActions ? ['Actions'] : [])
              ].map((heading) => (
                  <th key={heading} className="px-4 py-3 text-left text-xs font-bold uppercase text-white/45">
                    {heading}
                  </th>
                ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {queues.map((queue) => (
              <tr key={queue._id} className="transition hover:bg-white/[0.03]">
                <td className="px-4 py-4 text-sm font-extrabold text-white">{queue.queueNumber}</td>
                <td className="px-4 py-4 text-sm text-white/82">{queue.studentName}</td>
                <td className="px-4 py-4 text-sm text-white/62">{queue.studentNumber || '-'}</td>
                <td className="px-4 py-4 text-sm text-white/82">
                  <span className="font-bold">{queue.serviceCode}</span>
                  <span className="block text-xs text-white/45">{queue.serviceName}</span>
                </td>
                <td className="px-4 py-4">
                  <StatusBadge status={queue.status} />
                </td>
                <td className="px-4 py-4 text-sm text-white/62">{formatDate(queue.createdAt)}</td>
                <td className="px-4 py-4 text-sm text-white/62">{queue.processedByName || '-'}</td>
                {showActions && (
                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-2">
                      {queue.status === 'waiting' && (
                        <ActionButton icon={BellRing} label="Call" tone="cyan" onClick={() => onAction(queue, 'call')} />
                      )}
                      {(queue.status === 'waiting' || queue.status === 'called') && (
                        <ActionButton icon={PlayCircle} label="Serving" tone="emerald" onClick={() => onAction(queue, 'serving')} />
                      )}
                      {(queue.status === 'called' || queue.status === 'serving') && (
                        <ActionButton icon={CheckCircle2} label="Complete" tone="emerald" onClick={() => onAction(queue, 'complete')} />
                      )}
                      {!['completed', 'cancelled'].includes(queue.status) && (
                        <ActionButton icon={XCircle} label="Cancel" tone="rose" onClick={() => onAction(queue, 'cancel')} />
                      )}
                      {actionLoadingId === queue._id && <span className="text-xs text-white/45">Updating...</span>}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
