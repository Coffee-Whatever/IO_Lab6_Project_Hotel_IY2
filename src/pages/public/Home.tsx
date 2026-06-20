import { Minus, Plus, Search, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import HotelCard from '../../components/HotelCard';
import { useStore } from '../../services/AppStore';

export default function Home() {
  const { state } = useStore();
  const navigate = useNavigate();
  const [guests, setGuests] = useState(2);

  const promos = state.hotels.filter((h) => h.published).slice(0, 3);

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-blue-950 to-slate-900 p-8 text-white shadow-xl md:p-12">
        <h1 className="text-3xl font-extrabold tracking-tight md:text-5xl">
          Znajdź swój idealny <span className="text-teal-400">nocleg</span>
        </h1>
        <p className="mt-3 max-w-xl text-slate-300">
          Tysiące hoteli, apartamentów i domków w najlepszych cenach. Gwarancja Omnibus i pełna
          dostępność dla wszystkich gości.
        </p>

        <div className="mt-6 grid gap-3 rounded-2xl bg-white/10 p-4 backdrop-blur md:grid-cols-[1.5fr_1fr_auto_auto]">
          <input
            placeholder="Dokąd jedziesz?"
            className="rounded-xl border-0 bg-white px-4 py-3 text-sm text-slate-900 outline-none"
          />
          <input
            type="date"
            className="rounded-xl border-0 bg-white px-4 py-3 text-sm text-slate-900 outline-none"
          />
          <div className="flex items-center justify-between gap-2 rounded-xl bg-white px-3 py-2 text-slate-900">
            <button onClick={() => setGuests((g) => Math.max(1, g - 1))} className="rounded-lg bg-slate-100 p-1.5">
              <Minus size={16} />
            </button>
            <span className="text-sm font-semibold">{guests} os.</span>
            <button onClick={() => setGuests((g) => Math.min(10, g + 1))} className="rounded-lg bg-slate-100 p-1.5">
              <Plus size={16} />
            </button>
          </div>
          <button
            onClick={() => navigate('/szukaj')}
            className="flex items-center justify-center gap-2 rounded-xl bg-teal-500 px-6 py-3 text-sm font-bold transition hover:bg-teal-600"
          >
            <Search size={18} /> Szukaj
          </button>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="text-yellow-500" size={22} />
          <h2 className="text-2xl font-extrabold text-slate-900">Najnowsze oferty!</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {promos.map((h) => (
            <HotelCard key={h.id} hotel={h} />
          ))}
        </div>
      </section>
    </div>
  );
}
