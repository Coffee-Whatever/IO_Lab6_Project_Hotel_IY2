import {
  Accessibility,
  ArrowLeft,
  Bus,
  Car,
  Heart,
  MapPin,
  Plane,
  ShieldCheck,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ImagePlaceholder, StarRating, formatDate, formatPLN } from '../../components/ui';
import { useStore } from '../../services/AppStore';
import { toggleFavorite } from '../../services/mockApi';

export default function Details() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, setState } = useStore();
  const hotel = state.hotels.find((h) => h.id === id);

  if (!hotel) {
    return (
      <div className="rounded-2xl bg-white p-12 text-center shadow-md">
        <p className="text-slate-500">Nie znaleziono obiektu.</p>
        <Link to="/szukaj" className="mt-3 inline-block text-teal-600 hover:underline">
          Wróć do wyników
        </Link>
      </div>
    );
  }

  const isFav = state.favorites.includes(hotel.id);

  return (
    <div>
      <button
        onClick={() => navigate(-1)}
        className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft size={16} /> Powrót do wyników
      </button>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        {/* Left: gallery + description */}
        <div className="space-y-6">
          <div className="grid grid-cols-4 grid-rows-2 gap-2">
            <ImagePlaceholder
              emoji={hotel.images[0]}
              seed={hotel.id}
              className="col-span-4 row-span-2 h-64 md:col-span-2 md:h-80"
              rounded="rounded-2xl"
            />
            {hotel.images.slice(1, 5).map((img, i) => (
              <ImagePlaceholder
                key={i}
                emoji={img}
                seed={hotel.id + i}
                className="hidden h-[9.5rem] md:flex"
                rounded="rounded-xl"
              />
            ))}
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-md">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                {hotel.category}
              </span>
              {hotel.accessible && (
                <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                  <Accessibility size={12} /> Brak barier
                </span>
              )}
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 md:text-3xl">{hotel.name}</h1>
            <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
              <MapPin size={15} /> {hotel.address} · {hotel.distanceToCenterKm} km od centrum
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">{hotel.description}</p>

            <div className="mt-5">
              <h3 className="mb-2 font-bold text-slate-800">Udogodnienia</h3>
              <div className="flex flex-wrap gap-2">
                {hotel.amenities.map((a) => (
                  <span key={a} className="rounded-xl bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 ring-1 ring-slate-100">
                    {a}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <h3 className="mb-2 font-bold text-slate-800">Transport i dodatki</h3>
              <div className="grid gap-2 sm:grid-cols-3">
                <div className="flex items-center gap-2 rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
                  <Plane size={18} className="text-teal-600" /> Transfer z lotniska
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
                  <Car size={18} className="text-teal-600" /> Wynajem samochodu
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
                  <Bus size={18} className="text-teal-600" /> Komunikacja miejska 200 m
                </div>
              </div>
            </div>
          </div>

          {/* Reviews feed */}
          <div className="rounded-2xl bg-white p-6 shadow-md">
            <h3 className="mb-3 font-bold text-slate-800">Opinie gości ({hotel.reviews.length})</h3>
            <div className="max-h-72 space-y-3 overflow-y-auto scroll-thin pr-1">
              {hotel.reviews.map((r) => (
                <div key={r.id} className="rounded-xl border border-slate-100 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-800">{r.author}</span>
                    <span className="text-xs text-slate-400">{formatDate(r.date)}</span>
                  </div>
                  <StarRating rating={r.rating} size={14} />
                  <p className="mt-1.5 text-sm text-slate-600">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: booking card */}
        <div className="lg:sticky lg:top-6 lg:self-start">
          <div className="rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-100">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-extrabold text-slate-900">
                  {formatPLN(hotel.pricePerNight)}
                  <span className="text-base font-normal text-slate-500"> / noc</span>
                </div>
              </div>
              <button
                onClick={() => setState((s) => toggleFavorite(s, hotel.id))}
                className="rounded-full bg-slate-100 p-2.5 transition hover:bg-slate-200"
                aria-label="Ulubione"
              >
                <Heart size={20} className={isFav ? 'fill-red-500 text-red-500' : 'text-slate-400'} />
              </button>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <StarRating rating={hotel.rating} />
              <span className="font-bold text-slate-800">{hotel.rating.toFixed(1)}</span>
              <span className="text-sm text-slate-400">({hotel.reviewsCount} opinii)</span>
            </div>

            {/* Omnibus compliance */}
            <div className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800 ring-1 ring-amber-200">
              Najniższa cena z ostatnich 30 dni: {formatPLN(hotel.lowestPrice30Days)}
            </div>

            <Link
              to={`/rezerwacja/${hotel.id}`}
              className="mt-5 block w-full rounded-xl bg-teal-500 py-3.5 text-center text-lg font-bold text-white shadow-md transition hover:bg-teal-600"
            >
              Rezerwuj Teraz
            </Link>

            <div className="mt-4 flex items-start gap-2 text-xs text-slate-500">
              <ShieldCheck size={16} className="mt-0.5 shrink-0 text-teal-600" />
              Bezpłatne anulowanie do 24h przed przyjazdem. Dane chronione zgodnie z RODO.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
