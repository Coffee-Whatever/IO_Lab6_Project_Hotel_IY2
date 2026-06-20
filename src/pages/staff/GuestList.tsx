import { Eye, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Modal } from '../../components/Modal';
import {
  PaymentBadge,
  StayStatusBadge,
  formatDate,
  formatPLN,
} from '../../components/ui';
import { useStore } from '../../services/AppStore';
import type { Booking, StayStatus } from '../../types';

const tabs: { key: StayStatus; label: string }[] = [
  { key: 'Do zameldowania', label: 'Do zameldowania' },
  { key: 'W trakcie pobytu', label: 'W trakcie pobytu' },
  { key: 'Do wymeldowania', label: 'Do wymeldowania' },
];

export default function GuestList() {
  const { state } = useStore();
  const [tab, setTab] = useState<StayStatus>('Do zameldowania');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Booking | null>(null);

  const filtered = useMemo(
    () =>
      state.bookings.filter(
        (b) => b.stayStatus === tab && b.guestName.toLowerCase().includes(query.toLowerCase()),
      ),
    [state.bookings, tab, query],
  );

  const countFor = (key: StayStatus) => state.bookings.filter((b) => b.stayStatus === key).length;

  return (
    <div>
      <h1 className="mb-1 text-2xl font-extrabold text-slate-900">Lista Gości</h1>
      <p className="mb-6 text-sm text-slate-500">Przeglądaj gości według etapu pobytu.</p>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`rounded-xl px-4 py-2 text-sm font-bold transition ${
                tab === t.key ? 'bg-blue-600 text-white shadow' : 'bg-white text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t.label} <span className="ml-1 opacity-70">({countFor(t.key)})</span>
            </button>
          ))}
        </div>
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Szukaj gościa..."
            className="rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl bg-white shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Gość</th>
                <th className="px-4 py-3">Obiekt</th>
                <th className="px-4 py-3">Pokój</th>
                <th className="px-4 py-3">Pobyt</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Szczegóły</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-semibold text-slate-800">{b.guestName}</td>
                  <td className="px-4 py-3 text-slate-600">{b.hotelName}</td>
                  <td className="px-4 py-3 font-mono">{b.roomNumber}</td>
                  <td className="px-4 py-3 text-slate-600">
                    {formatDate(b.checkIn)} – {formatDate(b.checkOut)}
                  </td>
                  <td className="px-4 py-3"><StayStatusBadge status={b.stayStatus} /></td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => setSelected(b)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-slate-200"
                    >
                      <Eye size={14} /> Podgląd
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-slate-400">
                    Brak gości w tej kategorii.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={!!selected} title="Szczegóły rezerwacji" onClose={() => setSelected(null)}>
        {selected && (
          <div className="space-y-3 text-sm">
            <Row label="Gość" value={selected.guestName} />
            <Row label="E-mail" value={selected.guestEmail} />
            <Row label="Obiekt" value={selected.hotelName} />
            <Row label="Pokój" value={selected.roomNumber} />
            <Row label="Przyjazd" value={formatDate(selected.checkIn)} />
            <Row label="Wyjazd" value={formatDate(selected.checkOut)} />
            <Row label="Liczba gości" value={`${selected.guests}`} />
            <Row label="Metoda płatności" value={selected.paymentMethod} />
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Status płatności</span>
              <PaymentBadge status={selected.paymentStatus} />
            </div>
            <Row label="Kwota" value={formatPLN(selected.total)} />
            {selected.specialRequest && (
              <div className="rounded-xl bg-orange-50 p-3 text-orange-800">
                <span className="font-bold">Specjalne życzenie:</span> {selected.specialRequest}
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-50 pb-2">
      <span className="text-slate-500">{label}</span>
      <span className="font-semibold text-slate-800">{value}</span>
    </div>
  );
}
