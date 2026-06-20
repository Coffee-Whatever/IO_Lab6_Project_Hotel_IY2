import { AlertTriangle, PackageCheck } from 'lucide-react';
import { useState } from 'react';
import { Modal } from '../../components/Modal';
import { useStore } from '../../services/AppStore';
import { updateInventory } from '../../services/mockApi';
import type { InventoryItem } from '../../types';

export default function StockLedger() {
  const { state, setState } = useStore();
  const [editing, setEditing] = useState<InventoryItem | null>(null);
  const [value, setValue] = useState(0);

  const openEdit = (item: InventoryItem) => {
    setEditing(item);
    setValue(item.quantity);
  };

  const save = () => {
    if (editing) setState((s) => updateInventory(s, editing.id, value));
    setEditing(null);
  };

  return (
    <div>
      <h1 className="mb-1 text-2xl font-extrabold text-slate-900">Magazyn</h1>
      <p className="mb-6 text-sm text-slate-500">
        Stan zasobów hotelowych. Pozycje poniżej 10% są oznaczane jako „Niski stan”.
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {state.inventory.map((item) => {
          const pct = Math.round((item.quantity / item.capacity) * 100);
          const low = pct < item.threshold;
          return (
            <div key={item.id} className="rounded-2xl bg-white p-5 shadow-md">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900">{item.name}</h3>
                {low ? (
                  <span className="flex animate-pulse-fast items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-bold text-red-700">
                    <AlertTriangle size={12} /> Niski stan
                  </span>
                ) : (
                  <span className="flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-bold text-green-700">
                    <PackageCheck size={12} /> OK
                  </span>
                )}
              </div>
              <div className="mb-1 flex items-baseline justify-between text-sm">
                <span className="font-semibold text-slate-700">
                  {item.quantity} / {item.capacity} {item.unit}
                </span>
                <span className={`font-bold ${low ? 'text-red-600' : 'text-slate-500'}`}>{pct}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full transition-all ${low ? 'bg-red-500' : pct < 40 ? 'bg-orange-400' : 'bg-green-500'}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <button
                onClick={() => openEdit(item)}
                className="mt-4 w-full rounded-xl bg-blue-600 py-2 text-sm font-bold text-white transition hover:bg-blue-700"
              >
                Zaktualizuj stan
              </button>
            </div>
          );
        })}
      </div>

      <Modal
        open={!!editing}
        title={`Zaktualizuj: ${editing?.name ?? ''}`}
        onClose={() => setEditing(null)}
        footer={
          <>
            <button onClick={() => setEditing(null)} className="rounded-xl px-4 py-2 font-semibold text-slate-600 hover:bg-slate-100">
              Anuluj
            </button>
            <button onClick={save} className="rounded-xl bg-blue-600 px-5 py-2 font-bold text-white hover:bg-blue-700">
              Zapisz
            </button>
          </>
        }
      >
        {editing && (
          <div className="space-y-3">
            <label className="flex flex-col gap-1 text-sm font-semibold text-slate-700">
              Nowa ilość ({editing.unit}), max {editing.capacity}
              <input
                type="number"
                min={0}
                max={editing.capacity}
                value={value}
                onChange={(e) => setValue(Number(e.target.value))}
                className="rounded-xl border border-slate-200 px-3 py-2.5 text-lg"
              />
            </label>
            <input
              type="range"
              min={0}
              max={editing.capacity}
              value={value}
              onChange={(e) => setValue(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>
        )}
      </Modal>
    </div>
  );
}
