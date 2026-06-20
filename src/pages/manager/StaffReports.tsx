import { StarRating } from '../../components/ui';
import { useStore } from '../../services/AppStore';

export default function StaffReports() {
  const { state } = useStore();

  return (
    <div>
      <h1 className="mb-1 text-2xl font-extrabold text-slate-900">Raporty personelu</h1>
      <p className="mb-6 text-sm text-slate-500">
        Metryki wydajności pracowników: czas obsługi pokoi oraz tempo meldowania.
      </p>

      <div className="overflow-hidden rounded-2xl bg-white shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Pracownik</th>
                <th className="px-4 py-3">Posprzątane pokoje</th>
                <th className="px-4 py-3">Śr. czas sprzątania</th>
                <th className="px-4 py-3">Śr. czas meldowania</th>
                <th className="px-4 py-3">Ocena</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {state.staffPerformance.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-semibold text-slate-800">{p.employee}</td>
                  <td className="px-4 py-3 text-slate-600">{p.roomsCleaned || '—'}</td>
                  <td className="px-4 py-3 text-slate-600">{p.avgTurnoverMin ? `${p.avgTurnoverMin} min` : '—'}</td>
                  <td className="px-4 py-3 text-slate-600">{p.avgCheckInMin ? `${p.avgCheckInMin} min` : '—'}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <StarRating rating={p.rating} size={14} />
                      <span className="font-semibold text-slate-700">{p.rating.toFixed(1)}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
