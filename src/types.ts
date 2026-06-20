// Strict TypeScript interfaces for the ZnajdzHotel.pl prototype.
// All domain vocabulary mirrors the Polish UI used across the app.

export type Role = 'klient' | 'pracownik' | 'menadzer';

export type Category = 'Pokoje' | 'Apartamenty' | 'Domki';

export type RoomStatus = 'Wolny' | 'Zajęty' | 'Do sprzątania' | 'Remont';

export type PaymentStatus = 'Opłacono' | 'W trakcie';

export type StayStatus =
  | 'Do zameldowania'
  | 'W trakcie pobytu'
  | 'Do wymeldowania'
  | 'Wymeldowano';

export type InvoiceStatus =
  | 'do zatwierdzenia'
  | 'zatwierdzona'
  | 'wysłana do ERP';

export type TicketStatus = 'Nowe' | 'W trakcie' | 'Zakończone';

export type TicketPriority = 'Niski' | 'Średni' | 'Wysoki';

export interface Review {
  id: string;
  author: string;
  rating: number; // 1-5
  date: string; // ISO date
  text: string;
}

export interface Hotel {
  id: string;
  name: string;
  category: Category;
  city: string;
  address: string;
  description: string;
  pricePerNight: number;
  /** Lowest price during the last 30 days (Omnibus directive compliance). */
  lowestPrice30Days: number;
  rating: number;
  reviewsCount: number;
  sizeSqm: number;
  maxGuests: number;
  distanceToCenterKm: number;
  accessible: boolean; // brak barier / dostępność dla niepełnosprawnych
  amenities: string[];
  tags: string[];
  images: string[]; // gradient/emoji placeholders, no real assets needed
  reviews: Review[];
  /** false until a manager approves the listing for public search. */
  published: boolean;
}

export interface Room {
  id: string;
  number: string;
  floor: number;
  hotelId: string;
  type: string;
  status: RoomStatus;
}

export interface InventoryItem {
  id: string;
  name: string;
  unit: string;
  quantity: number;
  capacity: number;
  threshold: number; // percentage threshold for "Niski stan"
}

export interface Booking {
  id: string;
  hotelId: string;
  hotelName: string;
  roomNumber: string;
  guestName: string;
  guestEmail: string;
  checkIn: string; // ISO date
  checkOut: string; // ISO date
  nights: number;
  guests: number;
  total: number;
  paymentStatus: PaymentStatus;
  paymentMethod: string;
  stayStatus: StayStatus;
  specialRequest?: string;
  createdAt: string;
  /** Marks bookings created by the demo "klient" account for the profile view. */
  ownedByClient: boolean;
}

export interface Invoice {
  id: string;
  number: string;
  guestName: string;
  bookingId: string;
  amount: number;
  issueDate: string;
  status: InvoiceStatus;
}

export interface Ticket {
  id: string;
  guestName: string;
  subject: string;
  message: string;
  priority: TicketPriority;
  status: TicketStatus;
  createdAt: string;
  /** Distinguishes complaints (reklamacje) from generic support tickets. */
  kind: 'reklamacja' | 'wsparcie';
}

export interface Shift {
  id: string;
  employee: string;
  role: string;
  day: string; // Polish weekday
  start: string;
  end: string;
}

export interface SpecialRequest {
  id: string;
  roomNumber: string;
  guestName: string;
  text: string;
  done: boolean;
}

export interface CompetitorPrice {
  id: string;
  hotelName: string;
  ourPrice: number;
  bookingPrice: number;
}

export interface StaffPerformance {
  id: string;
  employee: string;
  roomsCleaned: number;
  avgTurnoverMin: number;
  avgCheckInMin: number;
  rating: number;
}

export interface AppState {
  hotels: Hotel[];
  rooms: Room[];
  inventory: InventoryItem[];
  bookings: Booking[];
  invoices: Invoice[];
  tickets: Ticket[];
  shifts: Shift[];
  specialRequests: SpecialRequest[];
  competitors: CompetitorPrice[];
  staffPerformance: StaffPerformance[];
  favorites: string[]; // hotel ids
}

export interface UserPreferences {
  role: Role | null;
  language: 'pl' | 'en';
  theme: 'jasny' | 'ciemny';
  twoFactorEnabled: boolean;
}
