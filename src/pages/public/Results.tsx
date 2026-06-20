import { Accessibility, Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import HotelCard from '../../components/HotelCard';
import { useStore } from '../../services/AppStore';
import type { Category } from '../../types';

const allFacilities = ['Wi-Fi', 'Parking', 'Spa & Wellness', 'Klimatyzacja', 'Śniadanie', 'Kominek'];
const categories: (Category | 'Wszystkie')[] = ['Wszystkie', 'Pokoje', 'Apartamenty', 'Domki'];

type SortKey = 'cena-rosnaco' | 'cena-malejaco' | 'ocena' | 'odleglosc';

export default function Results() {
  const { state } = useStore();
  const [params, setParams] = useSearchParams();
  const activeCategory = (params.get('kategoria') as Category | null) ?? 'Wszystkie';

  const [destination, setDestination] = useState('');
  const [maxPrice, setMaxPrice] = useState(600);
  const [minRating, setMinRating] = useState(0);
  const [facilities, setFacilities] = useState<string[]>([]);
  const [onlyAccessible, setOnlyAccessible] = useState(false);
  const [sort, setSort] = useState<SortKey>('cena-rosnaco');
  const [showFilters, setShowFilters] = useState(false);

  const toggleFacility = (f: string) =>
    setFacilities((prev) => (prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]));

  const results = useMemo(() => {
    let list = state.hotels.filter((h) => h.published);
    if (activeCategory !== 'Wszystkie') list = list.filter((h) => h.category === activeCategory);
    if (destination.trim())
      list = list.filter(
        (h) =>
          h.city.toLowerCase().includes(destination.toLowerCase()) ||
          h.name.toLowerCase().includes(destination.toLowerCase()),
      );
    list = list.filter((h) => h.pricePerNight <= maxPrice);
    list = list.filter((h) => h.rating >= minRating);
    if (onlyAccessible) list = list.filter((h) => h.accessible);
    if (facilities.length)
      list = list.filter((h) => facilities.every((f) => h.amenities.includes(f)));

    const sorters: Record<SortKey, (a: typeof list[number], b: typeof list[number]) => number> = {
      'cena-rosnaco': (a, b) => a.pricePerNight - b.pricePerNight,
      'cena-malejaco': (a, b) => b.pricePerNight - a.pricePerNight,
      ocena: (a, b) => b.rating - a.rating,
      odleglosc: (a, b) => a.distanceToCenterKm - b.distanceToCenterKm,
    };
    return [...list].sort(sorters[sort]);
  }, [state.hotels, activeCategory, destination, maxPrice, minRating, onlyAccessible, facilities, sort]);

  const setCategory = (c: Category | 'Wszystkie') => {
    if (c === 'Wszystkie') setParams({});
    else setParams({ kategoria: c });
  };

  return (
    <div>
      {/* Search bar */}
      <div className="mb-5 rounded-2xl bg-slate-900 p-4 text-white shadow-md md:p-5">
        <div className="grid gap-3 md:grid-cols-[1fr_1fr_auto]">
          <label className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-slate-300">Dokąd jedziesz?</span>
            <input
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="np. Warszawa, Mazury..."
              className="rounded-xl border-0 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none ring-teal-400 focus:ring-2"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-slate-300">Kiedy jedziesz?</span>
            <input
              type="date"
              className="rounded-xl border-0 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none ring-teal-400 focus:ring-2"
            />
          </label>
          <button className="mt-auto flex items-center justify-center gap-2 rounded-xl bg-teal-500 px-6 py-2.5 text-sm font-bold text-white shadow transition hover:bg-teal-600">
            <Search size={18} /> Szukaj
          </button>
        </div>
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                activeCategory === c ? 'bg-teal-500 text-white' : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Promo banner */}
      <div className="mb-5 flex items-center gap-3 rounded-2xl bg-yellow-300 px-5 py-3 text-yellow-900 shadow-md">
        <Sparkles size={22} />
        <p className="text-sm font-bold">
          Najnowsze oferty! Sprawdź najlepsze ceny w {results.length} obiektach z gwarancją Omnibus.
        </p>
      </div>

      <button
        onClick={() => setShowFilters((s) => !s)}
        className="mb-4 flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow md:hidden"
      >
        <SlidersHorizontal size={16} /> Filtry
      </button>

      <div className="grid gap-6 md:grid-cols-[260px_1fr]">
        {/* Sidebar filters */}
        <aside className={`${showFilters ? 'block' : 'hidden'} md:block`}>
          <div className="space-y-5 rounded-2xl bg-white p-5 shadow-md">
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-800">
                Cena maksymalna: {maxPrice} zł
              </label>
              <input
                type="range"
                min={100}
                max={600}
                step={20}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-teal-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-slate-800">
                Minimalna ocena gości: {minRating.toFixed(1)}
              </label>
              <input
                type="range"
                min={0}
                max={5}
                step={0.5}
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
                className="w-full accent-teal-500"
              />
            </div>

            <div>
              <p className="mb-2 text-sm font-bold text-slate-800">Udogodnienia</p>
              <div className="space-y-1.5">
                {allFacilities.map((f) => (
                  <label key={f} className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
                    <input
                      type="checkbox"
                      checked={facilities.includes(f)}
                      onChange={() => toggleFacility(f)}
                      className="h-4 w-4 rounded accent-teal-500"
                    />
                    {f}
                  </label>
                ))}
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-2 rounded-xl bg-slate-50 p-3 text-sm font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={onlyAccessible}
                onChange={(e) => setOnlyAccessible(e.target.checked)}
                className="h-4 w-4 rounded accent-green-500"
              />
              <Accessibility size={16} /> Brak barier / dostępność
            </label>
          </div>
        </aside>

        {/* Results grid */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-600">
              Znaleziono {results.length}{' '}
              {results.length === 1 ? 'obiekt' : 'obiektów'}
            </p>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700"
            >
              <option value="cena-rosnaco">Cena: rosnąco</option>
              <option value="cena-malejaco">Cena: malejąco</option>
              <option value="ocena">Najwyżej oceniane</option>
              <option value="odleglosc">Najbliżej centrum</option>
            </select>
          </div>

          {results.length === 0 ? (
            <div className="rounded-2xl bg-white p-12 text-center text-slate-500 shadow-md">
              Brak wyników dla wybranych filtrów.
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((h) => (
                <HotelCard key={h.id} hotel={h} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
