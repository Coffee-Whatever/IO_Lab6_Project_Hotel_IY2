import { Star } from 'lucide-react';
import type { ReactNode } from 'react';
import type {
  InvoiceStatus,
  PaymentStatus,
  RoomStatus,
  StayStatus,
  TicketPriority,
  TicketStatus,
} from '../types';

export const formatPLN = (value: number): string =>
  new Intl.NumberFormat('pl-PL', {
    style: 'currency',
    currency: 'PLN',
    maximumFractionDigits: 0,
  }).format(value);

export const formatDate = (iso: string): string =>
  new Intl.DateTimeFormat('pl-PL', { day: '2-digit', month: 'short', year: 'numeric' }).format(
    new Date(iso),
  );

export function StarRating({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <span className="inline-flex items-center" aria-label={`Ocena ${rating} na 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={
            i <= Math.round(rating)
              ? 'fill-yellow-400 text-yellow-400'
              : 'fill-slate-200 text-slate-200'
          }
        />
      ))}
    </span>
  );
}

export function Badge({
  children,
  color = 'slate',
  className = '',
}: {
  children: ReactNode;
  color?: 'slate' | 'green' | 'teal' | 'blue' | 'orange' | 'red' | 'yellow' | 'purple';
  className?: string;
}) {
  const map: Record<string, string> = {
    slate: 'bg-slate-100 text-slate-700',
    green: 'bg-green-100 text-green-700',
    teal: 'bg-teal-100 text-teal-700',
    blue: 'bg-blue-100 text-blue-700',
    orange: 'bg-orange-100 text-orange-700',
    red: 'bg-red-100 text-red-700',
    yellow: 'bg-yellow-100 text-yellow-800',
    purple: 'bg-purple-100 text-purple-700',
  };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${map[color]} ${className}`}
    >
      {children}
    </span>
  );
}

export function RoomStatusBadge({ status }: { status: RoomStatus }) {
  const map: Record<RoomStatus, Parameters<typeof Badge>[0]['color']> = {
    Wolny: 'green',
    Zajęty: 'blue',
    'Do sprzątania': 'orange',
    Remont: 'red',
  };
  return <Badge color={map[status]}>{status}</Badge>;
}

export function StayStatusBadge({ status }: { status: StayStatus }) {
  const map: Record<StayStatus, Parameters<typeof Badge>[0]['color']> = {
    'Do zameldowania': 'blue',
    'W trakcie pobytu': 'green',
    'Do wymeldowania': 'orange',
    Wymeldowano: 'slate',
  };
  return <Badge color={map[status]}>{status}</Badge>;
}

export function PaymentBadge({ status }: { status: PaymentStatus }) {
  return <Badge color={status === 'Opłacono' ? 'green' : 'yellow'}>{status}</Badge>;
}

export function InvoiceStatusBadge({ status }: { status: InvoiceStatus }) {
  const map: Record<InvoiceStatus, Parameters<typeof Badge>[0]['color']> = {
    'do zatwierdzenia': 'yellow',
    zatwierdzona: 'blue',
    'wysłana do ERP': 'green',
  };
  return <Badge color={map[status]}>{status}</Badge>;
}

export function TicketStatusBadge({ status }: { status: TicketStatus }) {
  const map: Record<TicketStatus, Parameters<typeof Badge>[0]['color']> = {
    Nowe: 'blue',
    'W trakcie': 'orange',
    Zakończone: 'green',
  };
  return <Badge color={map[status]}>{status}</Badge>;
}

export function PriorityBadge({ priority }: { priority: TicketPriority }) {
  const map: Record<TicketPriority, Parameters<typeof Badge>[0]['color']> = {
    Niski: 'slate',
    Średni: 'yellow',
    Wysoki: 'red',
  };
  return <Badge color={map[priority]}>{priority}</Badge>;
}

const gradients = [
  'from-blue-500 to-indigo-600',
  'from-teal-500 to-emerald-600',
  'from-orange-400 to-pink-600',
  'from-purple-500 to-indigo-600',
  'from-sky-500 to-blue-700',
  'from-rose-400 to-red-600',
];

/** Deterministic gradient placeholder "photo" using an emoji + hashed gradient. */
export function ImagePlaceholder({
  emoji,
  seed,
  className = '',
  rounded = 'rounded-xl',
}: {
  emoji: string;
  seed: string;
  className?: string;
  rounded?: string;
}) {
  const hash = seed.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const g = gradients[hash % gradients.length];
  return (
    <div
      className={`flex items-center justify-center bg-gradient-to-br ${g} ${rounded} ${className}`}
      aria-hidden
    >
      <span className="text-4xl drop-shadow md:text-5xl">{emoji}</span>
    </div>
  );
}
