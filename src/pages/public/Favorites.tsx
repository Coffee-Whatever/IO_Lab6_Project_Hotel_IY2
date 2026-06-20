import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import HotelCard from '../../components/HotelCard';
import { useStore } from '../../services/AppStore';

export default function Favorites() {
  const { state } = useStore();
  const favHotels = state.hotels.filter((h) => state.favorites.includes(h.id));

  return (
    <div>
      <h1 className="mb-6 flex items-center gap-2 text-2xl font-extrabold text-slate-900">
        <Heart className="fill-red-500 text-red-500" /> Ulubione obiekty
      </h1>
      {favHotels.length === 0 ? (
        <div className="rounded-2xl bg-white p-12 text-center text-slate-500 shadow-md">
          Nie masz jeszcze ulubionych obiektów.{' '}
          <Link to="/szukaj" className="text-teal-600 hover:underline">
            Przeglądaj oferty
          </Link>
          .
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {favHotels.map((h) => (
            <HotelCard key={h.id} hotel={h} />
          ))}
        </div>
      )}
    </div>
  );
}
