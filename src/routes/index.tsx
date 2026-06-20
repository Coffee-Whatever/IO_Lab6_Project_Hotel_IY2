import {
  CalendarDays,
  ClipboardList,
  FileText,
  LayoutDashboard,
  LineChart,
  Package,
  PlusSquare,
  Receipt,
  Send,
  Users,
} from 'lucide-react';
import { Navigate, Route, Routes } from 'react-router-dom';
import PanelLayout, { type PanelNavItem } from '../components/PanelLayout';
import PublicLayout from '../components/PublicLayout';
import RequireRole from './RequireRole';

// Demo pages
import AboutProject from '../pages/demo/AboutProject';
import RoleSwitcher from '../pages/demo/RoleSwitcher';

// Public pages
import Checkout from '../pages/public/Checkout';
import ClientProfile from '../pages/public/ClientProfile';
import Details from '../pages/public/Details';
import Favorites from '../pages/public/Favorites';
import Home from '../pages/public/Home';
import Results from '../pages/public/Results';

// Staff pages
import GuestList from '../pages/staff/GuestList';
import ReceptionDashboard from '../pages/staff/ReceptionDashboard';
import Schedule from '../pages/staff/Schedule';
import StockLedger from '../pages/staff/StockLedger';
import SupportTickets from '../pages/staff/SupportTickets';

// Manager pages
import CompetitorFeed from '../pages/manager/CompetitorFeed';
import Invoices from '../pages/manager/Invoices';
import ListingControl from '../pages/manager/ListingControl';
import ManagerDashboard from '../pages/manager/ManagerDashboard';
import RoomMatrix from '../pages/manager/RoomMatrix';
import StaffReports from '../pages/manager/StaffReports';

const staffNav: PanelNavItem[] = [
  { to: '/pracownik', label: 'Recepcja', icon: ClipboardList, end: true },
  { to: '/pracownik/goscie', label: 'Lista Gości', icon: Users },
  { to: '/pracownik/grafik', label: 'Grafik pracy', icon: CalendarDays },
  { to: '/pracownik/magazyn', label: 'Magazyn', icon: Package },
  { to: '/pracownik/zgloszenia', label: 'Zgłoszenia', icon: Send },
];

const managerNav: PanelNavItem[] = [
  { to: '/menadzer', label: 'Dashboard KPI', icon: LayoutDashboard, end: true },
  { to: '/menadzer/oferty', label: 'Oferty', icon: PlusSquare },
  { to: '/menadzer/pokoje', label: 'Mapa pokoi', icon: LayoutDashboard },
  { to: '/menadzer/faktury', label: 'Faktury', icon: Receipt },
  { to: '/menadzer/raporty', label: 'Raporty personelu', icon: LineChart },
  { to: '/menadzer/konkurencja', label: 'Konkurencja', icon: FileText },
];

export default function AppRoutes() {
  return (
    <Routes>
      {/* Demo / landing */}
      <Route path="/" element={<RoleSwitcher />} />
      <Route path="/o-projekcie" element={<AboutProject />} />

      {/* Public client ecosystem */}
      <Route element={<PublicLayout />}>
        <Route path="/szukaj" element={<Results />} />
        <Route path="/start" element={<Home />} />
        <Route path="/hotel/:id" element={<Details />} />
        <Route path="/rezerwacja/:id" element={<Checkout />} />
        <Route path="/profil" element={<ClientProfile />} />
        <Route path="/ulubione" element={<Favorites />} />
      </Route>

      {/* Staff workspace */}
      <Route
        element={
          <RequireRole role="pracownik">
            <PanelLayout title="Panel Pracownika" nav={staffNav} />
          </RequireRole>
        }
      >
        <Route path="/pracownik" element={<ReceptionDashboard />} />
        <Route path="/pracownik/goscie" element={<GuestList />} />
        <Route path="/pracownik/grafik" element={<Schedule />} />
        <Route path="/pracownik/magazyn" element={<StockLedger />} />
        <Route path="/pracownik/zgloszenia" element={<SupportTickets />} />
      </Route>

      {/* Manager governance */}
      <Route
        element={
          <RequireRole role="menadzer">
            <PanelLayout title="Panel Menadżera" nav={managerNav} />
          </RequireRole>
        }
      >
        <Route path="/menadzer" element={<ManagerDashboard />} />
        <Route path="/menadzer/oferty" element={<ListingControl />} />
        <Route path="/menadzer/pokoje" element={<RoomMatrix />} />
        <Route path="/menadzer/faktury" element={<Invoices />} />
        <Route path="/menadzer/raporty" element={<StaffReports />} />
        <Route path="/menadzer/konkurencja" element={<CompetitorFeed />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
