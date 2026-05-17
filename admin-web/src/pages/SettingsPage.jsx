import { API_URL, SOCKET_URL } from '../services/api.js';

export default function SettingsPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Settings</h1>
        <p className="mt-1 text-sm text-white/50">Runtime endpoints and local network configuration.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="glass rounded-lg p-5">
          <h2 className="text-lg font-bold text-white">API Endpoint</h2>
          <p className="mt-3 break-all rounded-md border border-white/10 bg-white/5 px-4 py-3 text-sm text-emerald-100">{API_URL}</p>
        </section>

        <section className="glass rounded-lg p-5">
          <h2 className="text-lg font-bold text-white">Socket Endpoint</h2>
          <p className="mt-3 break-all rounded-md border border-white/10 bg-white/5 px-4 py-3 text-sm text-cyan-100">{SOCKET_URL}</p>
        </section>
      </div>

      <section className="glass rounded-lg p-5">
        <h2 className="text-lg font-bold text-white">Local Network</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {['Backend listens on 0.0.0.0', 'Admin Vite serves on WiFi', 'Mobile uses device IP, not localhost'].map((item) => (
            <div key={item} className="rounded-md border border-white/10 bg-white/5 p-4 text-sm font-semibold text-white/70">
              {item}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

