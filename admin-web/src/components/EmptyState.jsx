import { Inbox } from 'lucide-react';

export default function EmptyState({ title = 'Nothing here yet', message = 'Records will appear here when available.' }) {
  return (
    <div className="glass flex min-h-56 flex-col items-center justify-center rounded-lg p-8 text-center">
      <Inbox className="mb-4 h-10 w-10 text-white/35" />
      <h3 className="text-base font-semibold text-white">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-white/55">{message}</p>
    </div>
  );
}

