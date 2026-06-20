import { Clock } from 'lucide-react';
import { useStore } from '../../services/AppStore';

const days = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota', 'Niedziela'];

const roleColors: Record<string, string> = {
  Recepcja: 'bg-blue-100 text-blue-800 border-blue-200',
  Housekeeping: 'bg-teal-100 text-teal-800 border-teal-200',
  Konserwacja: 'bg-orange-100 text-orange-800 border-orange-200',
};

export default function Schedule() {
  const { state } = useStore();

  return (
    <div>
      <h1 className="mb-1 text-2xl font-extrabold text-slate-900">Grafik pracy</h1>
      <p className="mb-6 text-sm text-slate-500">Tygodniowy harmonogram zmian personelu.</p>

      <div className="overflow-x-auto rounded-2xl bg-white p-4 shadow-md">
        <div className="grid min-w-[900px] grid-cols-7 gap-3">
          {days.map((d) => {
            const dayShifts = state.shifts.filter((s) => s.day === d);
            return (
              <div key={d} className="rounded-xl bg-slate-50 p-3">
                <h3 className="mb-3 text-center text-sm font-bold text-slate-700">{d}</h3>
                <div className="space-y-2">
                  {dayShifts.length === 0 ? (
                    <p className="text-center text-xs text-slate-400">—</p>
                  ) : (
                    dayShifts.map((s) => (
                      <div
                        key={s.id}
                        className={`rounded-lg border p-2 text-xs ${roleColors[s.role] ?? 'bg-slate-100 text-slate-700 border-slate-200'}`}
                      >
                        <div className="font-bold">{s.employee}</div>
                        <div className="opacity-80">{s.role}</div>
                        <div className="mt-1 flex items-center gap-1 font-mono font-semibold">
                          <Clock size={11} /> {s.start}–{s.end}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
