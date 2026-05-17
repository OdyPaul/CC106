import { useEffect, useState } from 'react';
import EmptyState from '../components/EmptyState.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import api from '../services/api.js';

const maxCount = (items) => Math.max(...items.map((item) => item.count), 1);

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAnalytics = async () => {
      const { data } = await api.get('/analytics/summary');
      setAnalytics(data);
      setLoading(false);
    };

    loadAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="glass flex min-h-72 items-center justify-center rounded-lg">
        <LoadingSpinner label="Loading analytics" />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Analytics</h1>
        <p className="mt-1 text-sm text-white/50">Queue volume, service demand, and processing time.</p>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="glass rounded-lg p-5 xl:col-span-2">
          <h2 className="mb-4 text-lg font-bold text-white">Requests by Service</h2>
          {analytics.byService.length ? (
            <div className="space-y-4">
              {analytics.byService.map((item) => (
                <div key={item._id}>
                  <div className="mb-2 flex justify-between gap-4 text-sm">
                    <span className="font-semibold text-white">{item._id} · {item.name}</span>
                    <span className="text-white/55">{item.count}</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-white/8">
                    <div className="h-full rounded-full bg-emerald-300" style={{ width: `${(item.count / maxCount(analytics.byService)) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState title="No service data" message="Service analytics will appear after queue requests are created." />
          )}
        </div>

        <div className="glass rounded-lg p-5">
          <h2 className="mb-4 text-lg font-bold text-white">Average Processing</h2>
          <p className="text-5xl font-black text-white">{analytics.averageProcessingMinutes}</p>
          <p className="mt-2 text-sm text-white/50">minutes per completed request</p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="glass rounded-lg p-5">
          <h2 className="mb-4 text-lg font-bold text-white">Status Distribution</h2>
          <div className="space-y-3">
            {analytics.byStatus.map((item) => (
              <div key={item._id} className="flex items-center justify-between rounded-md border border-white/10 bg-white/5 px-4 py-3">
                <span className="capitalize text-white/70">{item._id}</span>
                <span className="font-extrabold text-white">{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-lg p-5">
          <h2 className="mb-4 text-lg font-bold text-white">Last 7 Days</h2>
          <div className="space-y-3">
            {analytics.daily.map((item) => (
              <div key={item._id}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-white/70">{item._id}</span>
                  <span className="font-bold text-white">{item.count}</span>
                </div>
                <div className="h-2 rounded-full bg-white/8">
                  <div className="h-full rounded-full bg-cyan-300" style={{ width: `${(item.count / maxCount(analytics.daily)) * 100}%` }} />
                </div>
              </div>
            ))}
            {!analytics.daily.length && <p className="text-sm text-white/50">No requests in the last seven days.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

