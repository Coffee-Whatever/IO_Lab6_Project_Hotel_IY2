import { LogOut, Menu, X, type LucideIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useStore } from '../services/AppStore';

export interface PanelNavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
}

function LiveClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const time = now.toLocaleTimeString('pl-PL');
  const date = now.toLocaleDateString('pl-PL', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  return (
    <div className="text-right">
      <div className="font-mono text-lg font-bold tabular-nums tracking-wider">{time}</div>
      <div className="text-xs text-blue-100">{date}</div>
    </div>
  );
}

export default function PanelLayout({
  title,
  nav,
}: {
  title: string;
  nav: PanelNavItem[];
}) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { setPrefs } = useStore();

  const logout = () => {
    setPrefs((p) => ({ ...p, role: null }));
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Top banner */}
      <header className="sticky top-0 z-30 flex items-center justify-between bg-blue-600 px-4 py-3 text-white shadow-md md:px-6">
        <div className="flex items-center gap-3">
          <button
            className="rounded-lg bg-white/15 p-2 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
          <h1 className="text-lg font-extrabold tracking-tight md:text-xl">{title}</h1>
        </div>
        <div className="flex items-center gap-4">
          <LiveClock />
          <button
            onClick={logout}
            className="hidden items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-sm font-semibold transition hover:bg-white/25 sm:flex"
          >
            <LogOut size={16} /> Wyloguj
          </button>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1500px]">
        {/* Sidebar */}
        <aside
          className={`${
            open ? 'block' : 'hidden'
          } fixed inset-x-0 top-[60px] z-20 border-b border-slate-200 bg-white p-3 md:static md:block md:w-64 md:shrink-0 md:border-b-0 md:border-r md:bg-slate-50`}
        >
          <nav className="flex flex-col gap-1">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
                  }`
                }
              >
                <item.icon size={18} />
                {item.label}
              </NavLink>
            ))}
            <button
              onClick={logout}
              className="mt-2 flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-200/70 sm:hidden"
            >
              <LogOut size={18} /> Wyloguj
            </button>
          </nav>
        </aside>

        <main className="min-w-0 flex-1 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
