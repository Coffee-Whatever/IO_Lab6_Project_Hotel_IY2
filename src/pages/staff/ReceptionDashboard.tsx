import { BellRing, Check, LogIn, LogOut } from 'lucide-react';
import {
  Badge,
  PaymentBadge,
  RoomStatusBadge,
  StayStatusBadge,
} from '../../components/ui';
import { useStore } from '../../services/AppStore';
import {
  checkInBooking,
  checkOutBooking,
  toggleSpecialRequest,
} from '../../services/mockApi';

export default function ReceptionDashboard() {
  const { state, setState } = useStore();

  const todays = state.bookings.filter(
    (b) => b.stayStatus === 'Do zameldowania' || b.stayStatus === 'Do wymeldowania' || b.stayStatus === 'W trakcie pobytu',
  );

  const roomStatus = (roomNumber: string) =>
    state.rooms.find((r) => r.number === roomNumber)?.status ?? 'Wolny';

  return (
    <div>
      <h1 className="mb-1 text-2xl font-extrabold text-slate-900">Dzisiejsze operacje</h1>
      <p className="mb-6 text-sm text-slate-500">
        Zarządzaj meldowaniem i wymeldowaniem gości. Zmiany aktualizują status pokoi w czasie rzeczywistym.
      </p>

      <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
        {/* Operations ledger */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3">Pokój</th>
                  <th className="px-4 py-3">Gość</th>
                  <th className="px-4 py-3">Status pobytu</th>
                  <th className="px-4 py-3">Płatność</th>
                  <th className="px-4 py-3">Stan pokoju</th>
                  <th className="px-4 py-3 text-right">Akcje</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {todays.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <span className="rounded-lg bg-slate-900 px-2.5 py-1 font-mono text-xs font-bold text-white">
                        {b.roomNumber}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-800">{b.guestName}</td>
                    <td className="px-4 py-3"><StayStatusBadge status={b.stayStatus} /></td>
                    <td className="px-4 py-3"><PaymentBadge status={b.paymentStatus} /></td>
                    <td className="px-4 py-3"><RoomStatusBadge status={roomStatus(b.roomNumber)} /></td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setState((s) => checkInBooking(s, b.id))}
                          disabled={b.stayStatus !== 'Do zameldowania'}
                          className="flex items-center gap-1.5 rounded-lg bg-green-500 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-green-600 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
                        >
                          <LogIn size={14} /> Zamelduj
                        </button>
                        <button
                          onClick={() => setState((s) => checkOutBooking(s, b.id))}
                          disabled={b.stayStatus === 'Do zameldowania' || b.stayStatus === 'Wymeldowano'}
                          className="flex items-center gap-1.5 rounded-lg bg-orange-500 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
                        >
                          <LogOut size={14} /> Wymelduj
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {todays.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-4 py-10 text-center text-slate-400">
                      Brak operacji na dziś.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Special requests panel */}
        <aside className="rounded-2xl border-2 border-orange-200 bg-orange-50 p-5 shadow-md">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-extrabold text-orange-800">
            <BellRing size={20} /> Specjalne życzenia
          </h2>
          <div className="space-y-3">
            {state.specialRequests.map((sr) => (
              <div
                key={sr.id}
                className={`rounded-xl bg-white p-3 shadow-sm ring-1 ring-orange-100 ${sr.done ? 'opacity-60' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-slate-900 px-2 py-0.5 font-mono text-xs font-bold text-white">
                    Pokój {sr.roomNumber}
                  </span>
                  <button
                    onClick={() => setState((s) => toggleSpecialRequest(s, sr.id))}
                    className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold ${
                      sr.done ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                    }`}
                  >
                    <Check size={12} /> {sr.done ? 'Zrobione' : 'Oznacz'}
                  </button>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-slate-700">{sr.guestName}</p>
                <p className={`text-sm text-slate-600 ${sr.done ? 'line-through' : ''}`}>{sr.text}</p>
              </div>
            ))}
            {state.specialRequests.every((sr) => sr.done) && (
              <Badge color="green">Wszystkie życzenia zrealizowane</Badge>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
