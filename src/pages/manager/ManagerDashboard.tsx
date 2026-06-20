import { BedDouble, MessageSquareWarning, Star, TrendingUp } from 'lucide-react';
import { formatPLN } from '../../components/ui';
import { useStore } from '../../services/AppStore';

const weeklyRevenue = [
  { day: 'Pon', value: 8200 },
  { day: 'Wt', value: 7400 },
  { day: 'Śr', value: 9100 },
  { day: 'Czw', value: 10200 },
  { day: 'Pt', value: 13800 },
  { day: 'Sob', value: 15600 },
  { day: 'Nd', value: 11200 },
];

export default function ManagerDashboard() {
  const { state } = useStore();

  const occupied = state.rooms.filter((r) => r.status === 'Zajęty').length;
  const occupancy = Math.round((occupied / state.rooms.length) * 100);
  const revenue = state.bookings
    .filter((b) => b.paymentStatus === 'Opłacono')
    .reduce((sum, b) => sum + b.total, 0);
  const avgRating = (
    state.hotels.reduce((s, h) => s + h.rating, 0) / state.hotels.length
  ).toFixed(1);
  const openComplaints = state.tickets.filter((t) => t.status !== 'Zakończone').length;
  const maxRevenue = Math.max(...weeklyRevenue.map((d) => d.value));

  const kpis = [
    { label: 'Obłożenie', value: `${occupancy}%`, icon: BedDouble, color: 'from-blue-500 to-indigo-600' },
    { label: 'Przychód brutto', value: formatPLN(revenue), icon: TrendingUp, color: 'from-teal-500 to-emerald-600' },
    { label: 'Średnia ocena', value: avgRating, icon: Star, color: 'from-amber-400 to-orange-500' },
    { label: 'Otwarte reklamacje', value: `${openComplaints}`, icon: MessageSquareWarning, color: 'from-rose-500 to-red-600' },
  ];

  return (
    <div>
      <h1 className="mb-1 text-2xl font-extrabold text-slate-900">Dashboard KPI</h1>
      <p className="mb-6 text-sm text-slate-500">Przegląd kluczowych wskaźników efektywności obiektu.</p>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-2xl bg-white p-5 shadow-md">
            <div className={`mb-3 inline-flex rounded-xl bg-gradient-to-br ${k.color} p-2.5 text-white`}>
              <k.icon size={22} />
            </div>
            <div className="text-2xl font-extrabold text-slate-900">{k.value}</div>
            <div className="text-sm text-slate-500">{k.label}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Revenue bar chart */}
        <div className="rounded-2xl bg-white p-6 shadow-md">
          <h2 className="mb-4 text-lg font-bold text-slate-900">Przychód tygodniowy</h2>
          <div className="flex h-56 items-end justify-between gap-2">
            {weeklyRevenue.map((d) => (
              <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex w-full flex-1 items-end">
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-blue-600 to-teal-400 transition-all"
                    style={{ height: `${(d.value / maxRevenue) * 100}%` }}
                    title={formatPLN(d.value)}
                  />
                </div>
                <span className="text-xs font-semibold text-slate-500">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Occupancy line-ish chart */}
        <div className="rounded-2xl bg-white p-6 shadow-md">
          <h2 className="mb-4 text-lg font-bold text-slate-900">Stan pokoi</h2>
          <div className="space-y-3">
            {(['Wolny', 'Zajęty', 'Do sprzątania', 'Remont'] as const).map((status) => {
              const count = state.rooms.filter((r) => r.status === status).length;
              const pct = Math.round((count / state.rooms.length) * 100);
              const colors: Record<string, string> = {
                Wolny: 'bg-green-500',
                Zajęty: 'bg-blue-500',
                'Do sprzątania': 'bg-orange-500',
                Remont: 'bg-red-500',
              };
              return (
                <div key={status}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="font-semibold text-slate-600">{status}</span>
                    <span className="text-slate-500">{count} ({pct}%)</span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                    <div className={`h-full rounded-full ${colors[status]}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
