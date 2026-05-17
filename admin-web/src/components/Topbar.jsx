import { LogOut, Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Topbar({ onMenu }) {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-coal/78 px-4 py-4 backdrop-blur-xl md:px-8">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onMenu}
          className="rounded-md p-2 text-white/70 hover:bg-white/10 hover:text-white md:hidden"
          aria-label="Open sidebar"
        >
          <Menu className="h-6 w-6" />
        </button>

        <div>
          <p className="text-xs font-semibold uppercase text-emerald-200/70">Live operations</p>
          <h2 className="text-lg font-bold text-white md:text-2xl">Registrar Queue Management</h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-semibold text-white">{user?.name}</p>
            <p className="text-xs text-white/45">{user?.email}</p>
          </div>
          <button
            type="button"
            onClick={logout}
            className="rounded-md border border-white/10 p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
            aria-label="Log out"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}

