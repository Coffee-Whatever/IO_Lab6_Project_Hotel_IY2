import { Heart, Hotel, LogOut, Menu, User, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useStore } from '../services/AppStore';
import type { Category } from '../types';

const categories: Category[] = ['Pokoje', 'Apartamenty', 'Domki'];

export default function PublicLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { setPrefs, state } = useStore();

  const logout = () => {
    setPrefs((p) => ({ ...p, role: null }));
    navigate('/');
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      {/* Desktop / tablet navy header */}
      <header className="hidden bg-slate-900 text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/szukaj" className="flex items-center gap-2 text-2xl font-extrabold tracking-tight">
            <span className="rounded-lg bg-teal-500 p-1.5">
              <Hotel size={22} className="text-white" />
            </span>
            ZnajdzHotel<span className="text-teal-400">.pl</span>
          </Link>

          <nav className="flex items-center gap-1">
            {categories.map((c) => (
              <Link
                key={c}
                to={`/szukaj?kategoria=${encodeURIComponent(c)}`}
                className="rounded-full px-4 py-1.5 text-sm font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white"
              >
                {c}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <NavLink
              to="/ulubione"
              className="relative flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white"
            >
              <Heart size={16} /> Ulubione
              {state.favorites.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-teal-500 px-1 text-[10px] font-bold">
                  {state.favorites.length}
                </span>
              )}
            </NavLink>
            <NavLink
              to="/profil"
              className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white"
            >
              <User size={16} /> Profil
            </NavLink>
            <button
              onClick={logout}
              className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              <LogOut size={16} /> Zmień rolę
            </button>
          </div>
        </div>
      </header>

      {/* Mobile gradient header */}
      <header className="mobile-hero-gradient text-white md:hidden">
        <div className="flex items-center justify-between px-4 py-4">
          <Link to="/szukaj" className="flex items-center gap-2 text-xl font-extrabold drop-shadow">
            <span className="rounded-lg bg-white/20 p-1.5">
              <Hotel size={18} />
            </span>
            ZnajdzHotel.pl
          </Link>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="rounded-lg bg-white/15 p-2"
            aria-label="Menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-4">
          {categories.map((c) => (
            <Link
              key={c}
              to={`/szukaj?kategoria=${encodeURIComponent(c)}`}
              className="touch-chip flex items-center whitespace-nowrap rounded-full bg-white/20 px-4 py-2 text-sm font-semibold backdrop-blur"
            >
              {c}
            </Link>
          ))}
        </div>
        {menuOpen && (
          <nav className="flex flex-col gap-1 border-t border-white/20 bg-black/10 px-4 py-3 text-sm font-semibold">
            <Link to="/szukaj" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 hover:bg-white/10">
              Strona główna
            </Link>
            <Link to="/ulubione" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 hover:bg-white/10">
              Ulubione ({state.favorites.length})
            </Link>
            <Link to="/profil" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 hover:bg-white/10">
              Profil
            </Link>
            <button onClick={logout} className="rounded-lg px-3 py-2 text-left hover:bg-white/10">
              Zmień rolę
            </button>
          </nav>
        )}
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 md:px-6 md:py-8">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500">
        <p>
          © {new Date().getFullYear()} ZnajdzHotel.pl — prototyp PWA (projekt inżynierii oprogramowania).
        </p>
        <Link to="/o-projekcie" className="text-teal-600 hover:underline">
          O projekcie
        </Link>
      </footer>
    </div>
  );
}
