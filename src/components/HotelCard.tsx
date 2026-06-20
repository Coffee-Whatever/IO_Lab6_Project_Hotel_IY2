import { Accessibility, Heart, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../services/AppStore';
import { toggleFavorite } from '../services/mockApi';
import type { Hotel } from '../types';
import { Badge, ImagePlaceholder, StarRating, formatPLN } from './ui';

export default function HotelCard({ hotel }: { hotel: Hotel }) {
  const { state, setState } = useStore();
  const isFav = state.favorites.includes(hotel.id);

  const isCheapest =
    hotel.pricePerNight === Math.min(...state.hotels.filter((h) => h.published).map((h) => h.pricePerNight));

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-md transition hover:shadow-xl">
      <div className="relative">
        <ImagePlaceholder
          emoji={hotel.images[0]}
          seed={hotel.id}
          rounded="rounded-none"
          className="h-44 w-full"
        />
        <button
          onClick={() => setState((s) => toggleFavorite(s, hotel.id))}
          className="absolute right-3 top-3 rounded-full bg-white/90 p-2 shadow transition hover:scale-110"
          aria-label={isFav ? 'Usuń z ulubionych' : 'Dodaj do ulubionych'}
        >
          <Heart
            size={18}
            className={isFav ? 'fill-red-500 text-red-500' : 'text-slate-400'}
          />
        </button>
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {isCheapest && <Badge color="teal">Najlepsza cena</Badge>}
          {hotel.accessible && (
            <Badge color="green">
              <Accessibility size={12} /> Brak barier
            </Badge>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-start justify-between gap-2">
          <h3 className="text-base font-bold text-slate-900">{hotel.name}</h3>
          <Badge color="slate">{hotel.category}</Badge>
        </div>
        <div className="mb-2 flex items-center gap-1 text-sm text-slate-500">
          <MapPin size={14} /> {hotel.city} · {hotel.distanceToCenterKm} km od centrum
        </div>
        <div className="mb-3 flex items-center gap-2">
          <StarRating rating={hotel.rating} size={14} />
          <span className="text-sm font-semibold text-slate-700">{hotel.rating.toFixed(1)}</span>
          <span className="text-xs text-slate-400">({hotel.reviewsCount} opinii)</span>
        </div>

        <div className="mb-3 flex flex-wrap gap-1.5">
          {hotel.tags.slice(0, 3).map((t) => (
            <span key={t} className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-end justify-between">
          <div>
            <div className="text-xl font-extrabold text-slate-900">
              {formatPLN(hotel.pricePerNight)}
              <span className="text-sm font-normal text-slate-500"> / noc</span>
            </div>
            <div className="text-[11px] text-slate-400">
              Najniższa cena z 30 dni: {formatPLN(hotel.lowestPrice30Days)}
            </div>
          </div>
          <Link
            to={`/hotel/${hotel.id}`}
            className="rounded-xl bg-teal-500 px-4 py-2 text-sm font-bold text-white shadow transition hover:bg-teal-600"
          >
            Zobacz
          </Link>
        </div>
      </div>
    </div>
  );
}
