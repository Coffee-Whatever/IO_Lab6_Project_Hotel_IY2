# ZnajdzHotel.pl

Interaktywny, w pełni kliencki prototyp PWA do rezerwacji i zarządzania hotelami
(projekt laboratoryjny z inżynierii oprogramowania). React 18 + Vite + TypeScript +
Tailwind CSS + React Router. Brak prawdziwego backendu — globalny stan jest
synchronizowany z `localStorage`. Cały interfejs jest po polsku.

## Cursor Cloud specific instructions

### Services / how to run
- This is a single front-end app. Standard scripts live in `package.json`:
  - `npm run dev` — Vite dev server on port `5173` (host exposed via `vite.config.ts`).
  - `npm run build` — type-checks with `tsc -b` then builds with Vite.
  - `npm run lint` — ESLint. Currently emits 2 non-blocking `react-refresh/only-export-components`
    warnings from `src/components/ui.tsx` (shared helpers + components in one file); these are
    expected and do not fail the build.
- There is no backend, database, or env vars to configure. `npm run dev` is fully self-contained.

### Architecture / non-obvious notes
- All persistent state goes through `src/services/mockApi.ts` (pure `AppState` transformers)
  and the `src/services/AppStore.tsx` React context. Mutations auto-persist to `localStorage`
  keys `znajdzhotel:state:v1` (domain data) and `znajdzhotel:prefs:v1` (role/theme/lang/2FA).
- Because state is persisted, cross-panel reactivity is real: e.g. a receptionist "Zamelduj"
  changes the room status seen on the Manager "Mapa pokoi", and a Manager "Dodaj ofertę" makes
  the hotel searchable in the Client app. To get a clean slate, use the
  "Zresetuj dane demonstracyjne" button on the client profile, or clear those localStorage keys.
- Routing/roles: `/` is the role switcher (login is intentionally bypassable). Selecting a role
  sets `prefs.role`; staff/manager routes are guarded by `src/routes/RequireRole.tsx`, so to reach
  `/pracownik` or `/menadzer` directly you must have chosen that role first (otherwise you are
  redirected to `/`).
- Responsive design swaps the desktop navy header for a purple→blue gradient mobile header below
  the `md` (768px) breakpoint; verify both widths when touching `src/components/PublicLayout.tsx`.
- Seed data (`Hotel Warszawa`, room numbers, inventory, etc.) lives in `src/data/mockData.ts`.
  Dates are generated relative to "today" so the dashboards always look live.
