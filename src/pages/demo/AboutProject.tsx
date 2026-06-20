import { ArrowLeft, Database, Layers, ShieldCheck, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';

const stack = [
  'React 18 + Vite',
  'TypeScript (strict)',
  'React Router v6',
  'Tailwind CSS',
  'lucide-react',
  'localStorage (persystencja)',
];

const features = [
  'Publiczny ekosystem klienta: wyszukiwarka, filtry, szczegóły oferty, wieloetapowa rezerwacja i profil.',
  'Panel pracownika: meldowanie/wymeldowanie, lista gości, grafik, magazyn i zgłoszenia.',
  'Panel menadżera: KPI, zarządzanie ofertami, mapa pokoi, faktury, raporty i konkurencja.',
  'Zgodność prawna: RODO/GDPR oraz dyrektywa Omnibus (najniższa cena z 30 dni).',
  'Pełna lokalizacja w języku polskim oraz responsywny layout mobilny (PWA).',
];

export default function AboutProject() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-slate-900 px-6 py-10 text-white">
        <div className="mx-auto max-w-4xl">
          <Link to="/" className="mb-4 inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white">
            <ArrowLeft size={16} /> Powrót do wyboru roli
          </Link>
          <h1 className="text-3xl font-extrabold md:text-4xl">O projekcie</h1>
          <p className="mt-2 max-w-2xl text-slate-300">
            ZnajdzHotel.pl to prototyp działający w całości po stronie klienta, stworzony na potrzeby
            modułu laboratoryjnego z inżynierii oprogramowania.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl space-y-6 px-6 py-10">
        <section className="rounded-2xl bg-white p-6 shadow-md">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-slate-900">
            <Layers size={20} className="text-teal-600" /> Stos technologiczny
          </h2>
          <div className="flex flex-wrap gap-2">
            {stack.map((s) => (
              <span key={s} className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-semibold text-slate-700">
                {s}
              </span>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-white p-6 shadow-md">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-slate-900">
            <Smartphone size={20} className="text-teal-600" /> Funkcje aplikacji
          </h2>
          <ul className="space-y-2">
            {features.map((f) => (
              <li key={f} className="flex gap-2 text-sm text-slate-600">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                {f}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl bg-white p-6 shadow-md">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-slate-900">
            <Database size={20} className="text-teal-600" /> Zarządzanie danymi
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Aplikacja nie posiada prawdziwego backendu. Globalny stan (hotele, pokoje, magazyn,
            faktury, rezerwacje) jest przechowywany w pamięci React i synchronizowany z
            <code className="mx-1 rounded bg-slate-100 px-1.5 py-0.5 text-teal-700">localStorage</code>.
            Dzięki temu zmiany wprowadzone w panelu pracownika lub menadżera są natychmiast widoczne
            w interfejsie klienta i utrzymują się po odświeżeniu strony. Dane można w każdej chwili
            zresetować do stanu początkowego z poziomu profilu klienta.
          </p>
        </section>

        <section className="rounded-2xl border border-teal-200 bg-teal-50 p-6">
          <h2 className="mb-2 flex items-center gap-2 text-lg font-bold text-teal-800">
            <ShieldCheck size={20} /> Zgodność i bezpieczeństwo
          </h2>
          <p className="text-sm text-teal-800">
            Interfejs odzwierciedla wymogi RODO (zgody na przetwarzanie danych), dyrektywy Omnibus
            (najniższa cena z ostatnich 30 dni) oraz symulowane uwierzytelnianie dwuskładnikowe (2FA)
            dostępne w profilu klienta.
          </p>
        </section>
      </div>
    </div>
  );
}
