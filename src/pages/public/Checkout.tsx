import { Check, CreditCard, ShieldCheck, Smartphone, Wallet } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { formatPLN } from '../../components/ui';
import { useStore } from '../../services/AppStore';
import { addBooking, uid } from '../../services/mockApi';
import type { Booking } from '../../types';

type PayMethod = 'BLIK' | 'Karta' | 'Google Pay' | 'Apple Pay';

const isoToday = (offset: number) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
};

export default function Checkout() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, setState } = useStore();
  const hotel = state.hotels.find((h) => h.id === id);

  const [step, setStep] = useState(1);
  const [checkIn, setCheckIn] = useState(isoToday(7));
  const [checkOut, setCheckOut] = useState(isoToday(10));
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [gdpr, setGdpr] = useState(false);
  const [specialRequest, setSpecialRequest] = useState('');
  const [payMethod, setPayMethod] = useState<PayMethod>('BLIK');
  const [blik, setBlik] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [error, setError] = useState('');

  const nights = useMemo(() => {
    const a = new Date(checkIn).getTime();
    const b = new Date(checkOut).getTime();
    return Math.max(1, Math.round((b - a) / 86400000));
  }, [checkIn, checkOut]);

  if (!hotel) {
    return (
      <div className="rounded-2xl bg-white p-12 text-center shadow-md">
        <p className="text-slate-500">Nie znaleziono obiektu do rezerwacji.</p>
        <Link to="/szukaj" className="mt-3 inline-block text-teal-600 hover:underline">
          Wróć do wyników
        </Link>
      </div>
    );
  }

  const total = hotel.pricePerNight * nights;

  const next = () => {
    setError('');
    if (step === 2) {
      if (!name.trim() || !email.trim()) return setError('Uzupełnij imię, nazwisko oraz adres e-mail.');
      if (!gdpr) return setError('Wymagana jest zgoda na przetwarzanie danych osobowych (RODO).');
    }
    if (step === 3) {
      if (payMethod === 'BLIK' && blik.length !== 6) return setError('Kod BLIK musi mieć 6 cyfr.');
      if (payMethod === 'Karta' && cardNumber.replace(/\s/g, '').length < 16)
        return setError('Podaj poprawny numer karty (16 cyfr).');
      confirmBooking();
      return;
    }
    setStep((s) => s + 1);
  };

  const confirmBooking = () => {
    const freeRoom = state.rooms.find((r) => r.hotelId === hotel.id && r.status === 'Wolny');
    const booking: Booking = {
      id: uid('bk'),
      hotelId: hotel.id,
      hotelName: hotel.name,
      roomNumber: freeRoom?.number ?? '—',
      guestName: name,
      guestEmail: email,
      checkIn,
      checkOut,
      nights,
      guests,
      total,
      paymentStatus: 'Opłacono',
      paymentMethod: payMethod,
      stayStatus: 'Do zameldowania',
      specialRequest: specialRequest.trim() || undefined,
      createdAt: new Date().toISOString().slice(0, 10),
      ownedByClient: true,
    };
    setState((s) => addBooking(s, booking));
    setStep(4);
  };

  const steps = ['Szczegóły', 'Dane gościa', 'Płatność', 'Potwierdzenie'];

  return (
    <div className="mx-auto max-w-3xl">
      {/* Stepper */}
      <div className="mb-6 flex items-center justify-between">
        {steps.map((label, i) => {
          const n = i + 1;
          const active = step >= n;
          return (
            <div key={label} className="flex flex-1 items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${
                    active ? 'bg-teal-500 text-white' : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {step > n ? <Check size={18} /> : n}
                </div>
                <span className={`mt-1 hidden text-xs font-semibold sm:block ${active ? 'text-teal-600' : 'text-slate-400'}`}>
                  {label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className={`mx-2 h-1 flex-1 rounded ${step > n ? 'bg-teal-500' : 'bg-slate-200'}`} />
              )}
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-md md:p-8">
        {error && (
          <div className="mb-4 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-700">{error}</div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900">Szczegóły rezerwacji</h2>
            <p className="text-sm text-slate-500">{hotel.name}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1 text-sm font-semibold text-slate-700">
                Data przyjazdu
                <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2.5" />
              </label>
              <label className="flex flex-col gap-1 text-sm font-semibold text-slate-700">
                Data wyjazdu
                <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2.5" />
              </label>
              <label className="flex flex-col gap-1 text-sm font-semibold text-slate-700">
                Liczba gości
                <input type="number" min={1} max={hotel.maxGuests} value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="rounded-xl border border-slate-200 px-3 py-2.5" />
              </label>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900">Dane gościa</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1 text-sm font-semibold text-slate-700">
                Imię i nazwisko
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Jan Kowalski" className="rounded-xl border border-slate-200 px-3 py-2.5" />
              </label>
              <label className="flex flex-col gap-1 text-sm font-semibold text-slate-700">
                Adres e-mail
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jan@example.com" className="rounded-xl border border-slate-200 px-3 py-2.5" />
              </label>
              <label className="flex flex-col gap-1 text-sm font-semibold text-slate-700 sm:col-span-2">
                Telefon
                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+48 600 000 000" className="rounded-xl border border-slate-200 px-3 py-2.5" />
              </label>
              <label className="flex flex-col gap-1 text-sm font-semibold text-slate-700 sm:col-span-2">
                Specjalne życzenia
                <textarea value={specialRequest} onChange={(e) => setSpecialRequest(e.target.value)} rows={3} placeholder="np. dodatkowa poduszka, cichy pokój..." className="rounded-xl border border-slate-200 px-3 py-2.5" />
              </label>
            </div>
            <label className="flex cursor-pointer items-start gap-2 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
              <input type="checkbox" checked={gdpr} onChange={(e) => setGdpr(e.target.checked)} className="mt-0.5 h-4 w-4 accent-teal-500" />
              <span>
                Wyrażam zgodę na przetwarzanie moich danych osobowych w celu realizacji rezerwacji zgodnie z
                <strong> RODO (GDPR)</strong>. Zapoznałem się z polityką prywatności.
              </span>
            </label>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900">Płatność</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {([
                { m: 'BLIK', icon: Smartphone },
                { m: 'Karta', icon: CreditCard },
                { m: 'Google Pay', icon: Wallet },
                { m: 'Apple Pay', icon: Wallet },
              ] as const).map(({ m, icon: Icon }) => (
                <button
                  key={m}
                  onClick={() => setPayMethod(m)}
                  className={`flex flex-col items-center gap-1.5 rounded-xl border-2 p-3 text-sm font-semibold transition ${
                    payMethod === m ? 'border-teal-500 bg-teal-50 text-teal-700' : 'border-slate-200 text-slate-600'
                  }`}
                >
                  <Icon size={20} /> {m}
                </button>
              ))}
            </div>

            {payMethod === 'BLIK' && (
              <label className="flex flex-col gap-1 text-sm font-semibold text-slate-700">
                Kod BLIK
                <input
                  inputMode="numeric"
                  maxLength={6}
                  value={blik}
                  onChange={(e) => setBlik(e.target.value.replace(/\D/g, ''))}
                  placeholder="6 cyfr"
                  className="w-40 rounded-xl border border-slate-200 px-3 py-2.5 text-lg tracking-[0.4em]"
                />
              </label>
            )}
            {payMethod === 'Karta' && (
              <div className="grid gap-3 sm:grid-cols-2">
                <input value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} placeholder="Numer karty" className="rounded-xl border border-slate-200 px-3 py-2.5" />
                <div className="grid grid-cols-2 gap-3">
                  <input placeholder="MM/RR" className="rounded-xl border border-slate-200 px-3 py-2.5" />
                  <input placeholder="CVC" className="rounded-xl border border-slate-200 px-3 py-2.5" />
                </div>
              </div>
            )}
            {(payMethod === 'Google Pay' || payMethod === 'Apple Pay') && (
              <div className="rounded-xl bg-slate-900 px-4 py-4 text-center text-sm font-semibold text-white">
                Zostaniesz przekierowany do {payMethod} (symulacja).
              </div>
            )}

            <div className="flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck size={16} className="text-teal-600" /> Płatność szyfrowana (symulacja, brak prawdziwej transakcji).
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="py-6 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <Check size={36} className="text-green-600" />
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900">Rezerwacja potwierdzona!</h2>
            <p className="mt-2 text-slate-600">
              Dziękujemy, {name || 'Gościu'}. Twoja rezerwacja w obiekcie <strong>{hotel.name}</strong> została
              zapisana. Potwierdzenie wysłaliśmy na {email || 'Twój adres e-mail'}.
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <Link to="/profil" className="rounded-xl bg-teal-500 px-5 py-2.5 font-bold text-white transition hover:bg-teal-600">
                Moje rezerwacje
              </Link>
              <button onClick={() => navigate('/szukaj')} className="rounded-xl bg-slate-100 px-5 py-2.5 font-bold text-slate-700 transition hover:bg-slate-200">
                Szukaj dalej
              </button>
            </div>
          </div>
        )}

        {/* Summary + nav */}
        {step < 4 && (
          <>
            <div className="mt-6 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
              <span className="text-sm text-slate-600">
                {nights} {nights === 1 ? 'noc' : 'nocy'} × {formatPLN(hotel.pricePerNight)}
              </span>
              <span className="text-lg font-extrabold text-slate-900">{formatPLN(total)}</span>
            </div>
            <div className="mt-5 flex justify-between">
              <button
                onClick={() => (step === 1 ? navigate(-1) : setStep((s) => s - 1))}
                className="rounded-xl px-5 py-2.5 font-semibold text-slate-600 transition hover:bg-slate-100"
              >
                Wstecz
              </button>
              <button
                onClick={next}
                className="rounded-xl bg-teal-500 px-6 py-2.5 font-bold text-white shadow transition hover:bg-teal-600"
              >
                {step === 3 ? `Zapłać ${formatPLN(total)}` : 'Dalej'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
