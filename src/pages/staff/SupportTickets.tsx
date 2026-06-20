import { ArrowRight, MessageSquare } from 'lucide-react';
import {
  PriorityBadge,
  TicketStatusBadge,
  Badge,
  formatDate,
} from '../../components/ui';
import { useStore } from '../../services/AppStore';
import { setTicketStatus } from '../../services/mockApi';
import type { TicketStatus } from '../../types';

const nextStatus: Record<TicketStatus, TicketStatus | null> = {
  Nowe: 'W trakcie',
  'W trakcie': 'Zakończone',
  Zakończone: null,
};

export default function SupportTickets() {
  const { state, setState } = useStore();

  return (
    <div>
      <h1 className="mb-1 text-2xl font-extrabold text-slate-900">Zgłoszenia</h1>
      <p className="mb-6 text-sm text-slate-500">
        Zgłoszenia wsparcia i reklamacje od gości. Przesuwaj je przez kolejne etapy realizacji.
      </p>

      <div className="space-y-3">
        {state.tickets.map((t) => {
          const next = nextStatus[t.status];
          return (
            <div key={t.id} className="rounded-2xl bg-white p-5 shadow-md">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-slate-900">{t.subject}</h3>
                    {t.kind === 'reklamacja' && <Badge color="purple">Reklamacja</Badge>}
                    <PriorityBadge priority={t.priority} />
                    <TicketStatusBadge status={t.status} />
                  </div>
                  <p className="flex items-center gap-1.5 text-sm text-slate-500">
                    <MessageSquare size={14} /> {t.guestName} · {formatDate(t.createdAt)}
                  </p>
                  <p className="mt-2 text-sm text-slate-600">{t.message}</p>
                </div>
                {next && (
                  <button
                    onClick={() => setState((s) => setTicketStatus(s, t.id, next))}
                    className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-blue-700"
                  >
                    {next === 'W trakcie' ? 'Podejmij' : 'Zakończ'} <ArrowRight size={15} />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
