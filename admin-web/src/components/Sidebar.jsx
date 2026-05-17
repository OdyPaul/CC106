import {
  BarChart3,
  History,
  LayoutDashboard,
  ListChecks,
  Settings,
  ShieldCheck,
  UsersRound,
  Workflow
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

const items = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/queues', label: 'Queue Management', icon: Workflow },
  { to: '/services', label: 'Services', icon: ListChecks },
  { to: '/accounts', label: 'Accounts', icon: UsersRound },
  { to: '/history', label: 'Queue History', icon: History },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/settings', label: 'Settings', icon: Settings }
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-black/50 transition md:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={onClose}
      />
      <aside
        className={`fixed left-0 top-0 z-40 h-screen w-72 border-r border-white/10 bg-coal/95 px-4 py-5 backdrop-blur-xl transition-transform md:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-8 flex items-center gap-3 px-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-300 text-coal">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase text-white/45">Registrar</p>
            <h1 className="text-lg font-bold text-white">Queue Admin</h1>
          </div>
        </div>

        <nav className="space-y-2">
          {items.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold transition ${
                  isActive ? 'bg-white text-coal' : 'text-white/64 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon className="h-5 w-5" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}

