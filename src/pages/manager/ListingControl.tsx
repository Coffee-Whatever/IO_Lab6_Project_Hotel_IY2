import { CheckCircle2, Eye, EyeOff, PlusSquare } from 'lucide-react';
import { useState } from 'react';
import { Modal } from '../../components/Modal';
import { Badge, formatPLN } from '../../components/ui';
import { useStore } from '../../services/AppStore';
import { addHotel, uid } from '../../services/mockApi';
import type { Category, Hotel } from '../../types';

const emptyForm = {
  name: '',
  category: 'Pokoje' as Category,
  city: '',
  pricePerNight: 300,
  sizeSqm: 25,
  amenities: '',
  tags: '',
  emoji: '🏨',
  accessible: false,
};

export default function ListingControl() {
  const { state, setState } = useStore();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const save = () => {
    if (!form.name.trim() || !form.city.trim()) return;
    const hotel: Hotel = {
      id: uid('h'),
      name: form.name,
      category: form.category,
      city: form.city,
      address: `${form.city}`,
      description: `Nowa oferta dodana przez menadżera: ${form.name}.`,
      pricePerNight: form.pricePerNight,
      lowestPrice30Days: Math.round(form.pricePerNight * 0.92),
      rating: 4.5,
      reviewsCount: 0,
      sizeSqm: form.sizeSqm,
      maxGuests: 2,
      distanceToCenterKm: 1,
      accessible: form.accessible,
      amenities: form.amenities.split(',').map((a) => a.trim()).filter(Boolean),
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      images: [form.emoji, '🛏️', '🛁', '🪟'],
      reviews: [],
      published: true,
    };
    setState((s) => addHotel(s, hotel));
    setForm(emptyForm);
    setOpen(false);
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Oferty</h1>
          <p className="text-sm text-slate-500">Zarządzaj listą obiektów. Nowe oferty są od razu widoczne dla klientów.</p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow transition hover:bg-blue-700"
        >
          <PlusSquare size={18} /> Dodaj ofertę
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl bg-white shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Obiekt</th>
                <th className="px-4 py-3">Kategoria</th>
                <th className="px-4 py-3">Miasto</th>
                <th className="px-4 py-3">Cena/noc</th>
                <th className="px-4 py-3">Ocena</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {state.hotels.map((h) => (
                <tr key={h.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-semibold text-slate-800">{h.name}</td>
                  <td className="px-4 py-3 text-slate-600">{h.category}</td>
                  <td className="px-4 py-3 text-slate-600">{h.city}</td>
                  <td className="px-4 py-3 font-semibold">{formatPLN(h.pricePerNight)}</td>
                  <td className="px-4 py-3 text-slate-600">{h.rating.toFixed(1)} ⭐</td>
                  <td className="px-4 py-3">
                    {h.published ? (
                      <Badge color="green"><Eye size={12} /> Opublikowana</Badge>
                    ) : (
                      <Badge color="slate"><EyeOff size={12} /> Ukryta</Badge>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={open}
        title="Dodaj nową ofertę"
        size="lg"
        onClose={() => setOpen(false)}
        footer={
          <>
            <button onClick={() => setOpen(false)} className="rounded-xl px-4 py-2 font-semibold text-slate-600 hover:bg-slate-100">
              Anuluj
            </button>
            <button onClick={save} className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2 font-bold text-white hover:bg-blue-700">
              <CheckCircle2 size={18} /> Zapisz ofertę
            </button>
          </>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nazwa obiektu">
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" placeholder="np. Hotel Gdańsk Old Town" />
          </Field>
          <Field label="Kategoria">
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as Category })} className="input">
              <option>Pokoje</option>
              <option>Apartamenty</option>
              <option>Domki</option>
            </select>
          </Field>
          <Field label="Miasto">
            <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="input" placeholder="np. Gdańsk" />
          </Field>
          <Field label="Cena za noc (zł)">
            <input type="number" value={form.pricePerNight} onChange={(e) => setForm({ ...form, pricePerNight: Number(e.target.value) })} className="input" />
          </Field>
          <Field label="Metraż (m²)">
            <input type="number" value={form.sizeSqm} onChange={(e) => setForm({ ...form, sizeSqm: Number(e.target.value) })} className="input" />
          </Field>
          <Field label="Ikona (emoji)">
            <input value={form.emoji} onChange={(e) => setForm({ ...form, emoji: e.target.value })} className="input" maxLength={2} />
          </Field>
          <Field label="Udogodnienia (po przecinku)">
            <input value={form.amenities} onChange={(e) => setForm({ ...form, amenities: e.target.value })} className="input" placeholder="Wi-Fi, Parking, Spa & Wellness" />
          </Field>
          <Field label="Tagi (po przecinku)">
            <input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} className="input" placeholder="Premium, Centrum" />
          </Field>
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 sm:col-span-2">
            <input type="checkbox" checked={form.accessible} onChange={(e) => setForm({ ...form, accessible: e.target.checked })} className="h-4 w-4 accent-green-500" />
            Dostępność dla osób niepełnosprawnych (brak barier)
          </label>
        </div>
        <style>{`.input{border:1px solid rgb(226 232 240);border-radius:0.75rem;padding:0.625rem 0.75rem;font-size:0.875rem;width:100%}`}</style>
      </Modal>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1 text-sm font-semibold text-slate-700">
      {label}
      {children}
    </label>
  );
}
