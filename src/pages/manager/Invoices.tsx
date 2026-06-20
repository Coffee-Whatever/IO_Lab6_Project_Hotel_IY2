import { useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { InvoiceStatusBadge, formatDate, formatPLN } from '../../components/ui';
import { useStore } from '../../services/AppStore';
import { approveInvoice } from '../../services/mockApi';
import type { InvoiceStatus } from '../../types';

const filters: { key: InvoiceStatus | 'wszystkie'; label: string }[] = [
  { key: 'wszystkie', label: 'Wszystkie' },
  { key: 'do zatwierdzenia', label: 'Do zatwierdzenia' },
  { key: 'zatwierdzona', label: 'Zatwierdzone' },
  { key: 'wysłana do ERP', label: 'Wysłane do ERP' },
];

export default function Invoices() {
  const { state, setState } = useStore();
  const [filter, setFilter] = useState<InvoiceStatus | 'wszystkie'>('wszystkie');

  const filtered = useMemo(
    () => state.invoices.filter((i) => filter === 'wszystkie' || i.status === filter),
    [state.invoices, filter],
  );

  return (
    <div>
      <h1 className="mb-1 text-2xl font-extrabold text-slate-900">Faktury i księgowość</h1>
      <p className="mb-6 text-sm text-slate-500">
        Symulacja automatycznej księgowości ERP. Zatwierdzaj faktury, aby przesunąć je w procesie.
      </p>

      <div className="mb-4 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`rounded-xl px-4 py-2 text-sm font-bold transition ${
              filter === f.key ? 'bg-blue-600 text-white shadow' : 'bg-white text-slate-600 hover:bg-slate-100'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl bg-white shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Numer</th>
                <th className="px-4 py-3">Klient</th>
                <th className="px-4 py-3">Data</th>
                <th className="px-4 py-3">Kwota</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Akcja</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono font-semibold text-slate-800">{inv.number}</td>
                  <td className="px-4 py-3 text-slate-600">{inv.guestName}</td>
                  <td className="px-4 py-3 text-slate-600">{formatDate(inv.issueDate)}</td>
                  <td className="px-4 py-3 font-semibold">{formatPLN(inv.amount)}</td>
                  <td className="px-4 py-3"><InvoiceStatusBadge status={inv.status} /></td>
                  <td className="px-4 py-3 text-right">
                    {inv.status !== 'wysłana do ERP' ? (
                      <button
                        onClick={() => setState((s) => approveInvoice(s, inv.id))}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-green-500 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-green-600"
                      >
                        <CheckCircle2 size={14} />
                        {inv.status === 'do zatwierdzenia' ? 'Zatwierdź fakturę' : 'Wyślij do ERP'}
                      </button>
                    ) : (
                      <span className="text-xs font-semibold text-slate-400">Zakończono</span>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-slate-400">Brak faktur.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
