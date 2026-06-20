import { Heart, KeyRound, Languages, Moon, RotateCcw, Send, Sun } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Badge,
  PaymentBadge,
  StayStatusBadge,
  formatDate,
  formatPLN,
} from '../../components/ui';
import { useStore } from '../../services/AppStore';
import { addTicket, toggleFavorite, uid } from '../../services/mockApi';

export default function ClientProfile() {
  const { state, setState, prefs, setPrefs, resetAll } = useStore();
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const myBookings = state.bookings.filter((b) => b.ownedByClient);
  const favHotels = state.hotels.filter((h) => state.favorites.includes(h.id));

  const submitComplaint = () => {
    if (!subject.trim() || !message.trim()) return;
    setState((s) =>
      addTicket(s, {
        id: uid('tk'),
        guestName: 'Klient (demo)',
        subject,
        message,
        priority: 'Średni',
        status: 'Nowe',
        createdAt: new Date().toISOString().slice(0, 10),
        kind: 'reklamacja',
      }),
    );
    setSubject('');
    setMessage('');
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-slate-900">Mój profil</h1>

      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-6">
          {/* Bookings */}
          <section className="rounded-2xl bg-white p-6 shadow-md">
            <h2 className="mb-4 text-lg font-bold text-slate-900">Moje rezerwacje ({myBookings.length})</h2>
            {myBookings.length === 0 ? (
              <p className="text-sm text-slate-500">Brak rezerwacji. <Link to="/szukaj" className="text-teal-600 hover:underline">Znajdź nocleg</Link>.</p>
            ) : (
              <div className="space-y-3">
                {myBookings.map((b) => (
                  <div key={b.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 p-4">
                    <div>
                      <div className="font-bold text-slate-800">{b.hotelName}</div>
                      <div className="text-sm text-slate-500">
                        {formatDate(b.checkIn)} – {formatDate(b.checkOut)} · pokój {b.roomNumber} · {b.guests} os.
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <StayStatusBadge status={b.stayStatus} />
                      <PaymentBadge status={b.paymentStatus} />
                      <span className="font-extrabold text-slate-900">{formatPLN(b.total)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Complaint form */}
          <section className="rounded-2xl bg-white p-6 shadow-md">
            <h2 className="mb-4 text-lg font-bold text-slate-900">Zgłoszenie reklamacji</h2>
            {sent && (
              <div className="mb-3 rounded-xl bg-green-50 px-4 py-2.5 text-sm font-semibold text-green-700">
                Reklamacja została wysłana. Zespół wsparcia skontaktuje się wkrótce.
              </div>
            )}
            <div className="space-y-3">
              <input
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Temat reklamacji"
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
              />
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                placeholder="Opisz problem..."
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
              />
              <button
                onClick={submitComplaint}
                className="flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-teal-600"
              >
                <Send size={16} /> Wyślij reklamację
              </button>
            </div>
          </section>
        </div>

        <div className="space-y-6">
          {/* Favorites shelf */}
          <section className="rounded-2xl bg-white p-6 shadow-md">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900">
              <Heart size={18} className="text-red-500" /> Ulubione hotele
            </h2>
            {favHotels.length === 0 ? (
              <p className="text-sm text-slate-500">Brak ulubionych obiektów.</p>
            ) : (
              <div className="space-y-2">
                {favHotels.map((h) => (
                  <div key={h.id} className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 p-3">
                    <Link to={`/hotel/${h.id}`} className="text-sm font-semibold text-slate-800 hover:text-teal-600">
                      {h.name}
                    </Link>
                    <button onClick={() => setState((s) => toggleFavorite(s, h.id))} aria-label="Usuń z ulubionych">
                      <Heart size={18} className="fill-red-500 text-red-500" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Settings */}
          <section className="rounded-2xl bg-white p-6 shadow-md">
            <h2 className="mb-4 text-lg font-bold text-slate-900">Ustawienia</h2>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <Languages size={18} /> Język
                </span>
                <div className="flex gap-1 rounded-lg bg-slate-100 p-1">
                  {(['pl', 'en'] as const).map((l) => (
                    <button
                      key={l}
                      onClick={() => setPrefs((p) => ({ ...p, language: l }))}
                      className={`rounded-md px-3 py-1 text-xs font-bold uppercase ${prefs.language === l ? 'bg-white shadow text-teal-600' : 'text-slate-500'}`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  {prefs.theme === 'ciemny' ? <Moon size={18} /> : <Sun size={18} />} Motyw
                </span>
                <div className="flex gap-1 rounded-lg bg-slate-100 p-1">
                  {(['jasny', 'ciemny'] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setPrefs((p) => ({ ...p, theme: t }))}
                      className={`rounded-md px-3 py-1 text-xs font-bold capitalize ${prefs.theme === t ? 'bg-white shadow text-teal-600' : 'text-slate-500'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <KeyRound size={18} /> Uwierzytelnianie 2FA
                </span>
                <button
                  onClick={() => setPrefs((p) => ({ ...p, twoFactorEnabled: !p.twoFactorEnabled }))}
                  className={`relative h-6 w-11 rounded-full transition ${prefs.twoFactorEnabled ? 'bg-teal-500' : 'bg-slate-300'}`}
                  aria-label="Przełącz 2FA"
                >
                  <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${prefs.twoFactorEnabled ? 'left-[22px]' : 'left-0.5'}`} />
                </button>
              </div>
              {prefs.twoFactorEnabled && (
                <Badge color="green">2FA aktywne — Twoje konto jest dodatkowo chronione</Badge>
              )}
            </div>
          </section>

          {/* Reset demo data */}
          <button
            onClick={() => {
              if (confirm('Przywrócić dane demonstracyjne do stanu początkowego?')) resetAll();
            }}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            <RotateCcw size={16} /> Zresetuj dane demonstracyjne
          </button>
        </div>
      </div>
    </div>
  );
}
