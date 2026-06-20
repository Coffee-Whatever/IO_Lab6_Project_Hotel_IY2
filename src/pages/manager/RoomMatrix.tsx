import { useState } from 'react';
import { Modal } from '../../components/Modal';
import { RoomStatusBadge } from '../../components/ui';
import { useStore } from '../../services/AppStore';
import { setRoomStatus } from '../../services/mockApi';
import type { Room, RoomStatus } from '../../types';

const statusStyles: Record<RoomStatus, string> = {
  Wolny: 'bg-green-100 text-green-800 ring-green-200 hover:bg-green-200',
  Zajęty: 'bg-blue-100 text-blue-800 ring-blue-200 hover:bg-blue-200',
  'Do sprzątania': 'bg-orange-100 text-orange-800 ring-orange-200 hover:bg-orange-200',
  Remont: 'bg-red-100 text-red-800 ring-red-200 hover:bg-red-200',
};

export default function RoomMatrix() {
  const { state, setState } = useStore();
  const [selected, setSelected] = useState<Room | null>(null);

  const floors = [...new Set(state.rooms.map((r) => r.floor))].sort((a, b) => a - b);

  const setStatus = (status: RoomStatus) => {
    if (!selected) return;
    setState((s) => setRoomStatus(s, selected.number, status));
    setSelected({ ...selected, status });
  };

  return (
    <div>
      <h1 className="mb-1 text-2xl font-extrabold text-slate-900">Mapa pokoi</h1>
      <p className="mb-4 text-sm text-slate-500">
        Wizualny przegląd stanu pokoi. Kliknij pokój, aby zmienić status lub zablokować na czas remontu.
      </p>

      <div className="mb-6 flex flex-wrap gap-3 text-sm">
        {(['Wolny', 'Zajęty', 'Do sprzątania', 'Remont'] as RoomStatus[]).map((s) => (
          <RoomStatusBadge key={s} status={s} />
        ))}
      </div>

      <div className="space-y-6">
        {floors.map((floor) => (
          <div key={floor} className="rounded-2xl bg-white p-5 shadow-md">
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-400">
              Piętro {floor}
            </h2>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-8">
              {state.rooms
                .filter((r) => r.floor === floor)
                .map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setSelected(r)}
                    className={`flex flex-col items-center rounded-xl p-4 font-bold ring-1 transition ${statusStyles[r.status]}`}
                  >
                    <span className="font-mono text-lg">{r.number}</span>
                    <span className="text-[10px] font-semibold uppercase opacity-80">{r.type}</span>
                  </button>
                ))}
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!selected} title={`Pokój ${selected?.number ?? ''}`} onClose={() => setSelected(null)}>
        {selected && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Aktualny status</span>
              <RoomStatusBadge status={selected.status} />
            </div>
            <p className="text-sm font-semibold text-slate-700">Zmień status pokoju:</p>
            <div className="grid grid-cols-2 gap-2">
              {(['Wolny', 'Zajęty', 'Do sprzątania', 'Remont'] as RoomStatus[]).map((s) => (
                <button
                  key={s}
                  onClick={() => setStatus(s)}
                  className={`rounded-xl px-3 py-2.5 text-sm font-bold ring-1 transition ${statusStyles[s]} ${
                    selected.status === s ? 'ring-2 ring-offset-1' : ''
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <button
              onClick={() => setStatus('Remont')}
              className="w-full rounded-xl bg-red-600 py-2.5 text-sm font-bold text-white transition hover:bg-red-700"
            >
              Zablokuj pokój (Remont)
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}
