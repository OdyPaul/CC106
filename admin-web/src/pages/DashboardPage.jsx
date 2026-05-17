import { RadioTower } from 'lucide-react';
import { useEffect, useState } from 'react';
import StatCard from '../components/StatCard.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import { useSocket } from '../context/SocketContext.jsx';
import api from '../services/api.js';

const emptyStats = {
  waiting: 0,
  called: 0,
  serving: 0,
  completed: 0
};

export default function DashboardPage() {
  const { socket } = useSocket();
  const [stats, setStats] = useState(emptyStats);
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    const loadDashboard = async () => {
      const [statsResponse, currentResponse] = await Promise.all([api.get('/queues/stats'), api.get('/queues/current')]);
      setStats(statsResponse.data.stats);
      setCurrent(currentResponse.data.queue);
    };

    loadDashboard();
  }, []);

  useEffect(() => {
    if (!socket) {
      return undefined;
    }

    socket.on('queue:stats', setStats);
    socket.on('queue:current', setCurrent);

    return () => {
      socket.off('queue:stats', setStats);
      socket.off('queue:current', setCurrent);
    };
  }, [socket]);

  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Waiting" value={stats.waiting} accent="amber" />
        <StatCard label="Called" value={stats.called} accent="cyan" />
        <StatCard label="Serving" value={stats.serving} accent="emerald" />
        <StatCard label="Completed" value={stats.completed} accent="rose" />
      </section>

      <section className="glass overflow-hidden rounded-lg shadow-glow">
        <div className="border-b border-white/10 px-6 py-5">
          <div className="flex items-center gap-3 text-emerald-100">
            <RadioTower className="h-6 w-6" />
            <h2 className="text-xl font-extrabold">Big Now Serving Screen</h2>
          </div>
        </div>
        <div className="flex min-h-[380px] flex-col items-center justify-center px-6 py-10 text-center">
          <p className="text-lg font-bold uppercase tracking-normal text-white/45">Now Serving</p>
          <div className="mt-5 text-6xl font-black tracking-normal text-white sm:text-8xl">
            {current?.queueNumber || '----'}
          </div>
          {current ? (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <StatusBadge status={current.status} />
              <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/70">
                {current.serviceCode} · {current.studentName}
              </span>
            </div>
          ) : (
            <p className="mt-5 text-white/50">No queue is currently called or serving.</p>
          )}
        </div>
      </section>
    </div>
  );
}

