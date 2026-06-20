import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { Badge, formatPLN } from '../../components/ui';
import { useStore } from '../../services/AppStore';

export default function CompetitorFeed() {
  const { state } = useStore();

  const cheaperCount = state.competitors.filter((c) => c.ourPrice < c.bookingPrice).length;

  return (
    <div>
      <h1 className="mb-1 text-2xl font-extrabold text-slate-900">Monitoring konkurencji</h1>
      <p className="mb-6 text-sm text-slate-500">
        Porównanie cen ZnajdzHotel.pl z symulowanym feedem Booking.com. Jesteśmy tańsi w {cheaperCount} z{' '}
        {state.competitors.length} obiektów.
      </p>

      <div className="overflow-hidden rounded-2xl bg-white shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Obiekt</th>
                <th className="px-4 py-3">Nasza cena</th>
                <th className="px-4 py-3">Booking.com</th>
                <th className="px-4 py-3">Różnica</th>
                <th className="px-4 py-3">Przewaga</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {state.competitors.map((c) => {
                const diff = c.ourPrice - c.bookingPrice;
                const cheaper = diff < 0;
                return (
                  <tr key={c.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-slate-800">{c.hotelName}</td>
                    <td className="px-4 py-3 font-bold text-teal-600">{formatPLN(c.ourPrice)}</td>
                    <td className="px-4 py-3 text-slate-600">{formatPLN(c.bookingPrice)}</td>
                    <td className={`px-4 py-3 font-semibold ${cheaper ? 'text-green-600' : 'text-red-600'}`}>
                      {cheaper ? '−' : '+'}{formatPLN(Math.abs(diff))}
                    </td>
                    <td className="px-4 py-3">
                      {cheaper ? (
                        <Badge color="green"><ArrowDownRight size={12} /> Tańsi</Badge>
                      ) : (
                        <Badge color="red"><ArrowUpRight size={12} /> Drożsi</Badge>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
