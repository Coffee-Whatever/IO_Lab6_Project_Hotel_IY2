import { Briefcase, Building2, Hotel, Info, UserRound } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../services/AppStore';
import type { Role } from '../../types';

const roles: {
  role: Role;
  label: string;
  desc: string;
  icon: typeof UserRound;
  to: string;
  accent: string;
}[] = [
  {
    role: 'klient',
    label: 'Zaloguj jako Klient',
    desc: 'Przeglądaj oferty, rezerwuj pokoje, zarządzaj profilem i ulubionymi.',
    icon: UserRound,
    to: '/szukaj',
    accent: 'from-teal-500 to-emerald-600',
  },
  {
    role: 'pracownik',
    label: 'Zaloguj jako Pracownik Recepcji',
    desc: 'Meldowanie gości, magazyn, grafik pracy i zgłoszenia.',
    icon: Briefcase,
    to: '/pracownik',
    accent: 'from-blue-500 to-indigo-600',
  },
  {
    role: 'menadzer',
    label: 'Zaloguj jako Menadżer',
    desc: 'Analityka KPI, oferty, faktury i monitoring konkurencji.',
    icon: Building2,
    to: '/menadzer',
    accent: 'from-purple-500 to-indigo-600',
  },
];

export default function RoleSwitcher() {
  const navigate = useNavigate();
  const { setPrefs } = useStore();

  const choose = (role: Role, to: string) => {
    setPrefs((p) => ({ ...p, role }));
    navigate(to);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-4 py-12 text-white">
      <div className="mb-10 text-center">
        <div className="mb-4 inline-flex items-center gap-3 text-4xl font-extrabold tracking-tight md:text-5xl">
          <span className="rounded-2xl bg-teal-500 p-3 shadow-xl">
            <Hotel size={36} />
          </span>
          ZnajdzHotel<span className="text-teal-400">.pl</span>
        </div>
        <p className="mx-auto max-w-xl text-slate-300">
          Interaktywny prototyp PWA do rezerwacji i zarządzania hotelami. Wybierz rolę, aby
          rozpocząć demonstrację. Mechanizmy bezpieczeństwa są celowo pominięte na potrzeby oceny.
        </p>
      </div>

      <div className="grid w-full max-w-5xl gap-6 md:grid-cols-3">
        {roles.map((r) => (
          <button
            key={r.role}
            onClick={() => choose(r.role, r.to)}
            className="group flex flex-col items-start gap-4 rounded-2xl bg-white/5 p-6 text-left ring-1 ring-white/10 backdrop-blur transition hover:scale-[1.02] hover:bg-white/10 hover:shadow-xl"
          >
            <span className={`rounded-2xl bg-gradient-to-br ${r.accent} p-3 shadow-lg`}>
              <r.icon size={28} />
            </span>
            <span className="text-lg font-bold">{r.label}</span>
            <span className="text-sm text-slate-300">{r.desc}</span>
            <span className="mt-auto rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold transition group-hover:bg-teal-500">
              Wejdź →
            </span>
          </button>
        ))}
      </div>

      <button
        onClick={() => navigate('/o-projekcie')}
        className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white"
      >
        <Info size={16} /> O projekcie
      </button>
    </div>
  );
}
