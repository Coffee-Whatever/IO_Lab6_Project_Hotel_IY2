// LocalStorage-backed "API". There is no real backend: every mutation is a pure
// transformation of AppState that the React store persists to localStorage so
// that changes in the Staff / Manager panels are reflected in the Client app
// (and vice-versa) across reloads.

import { initialState } from '../data/mockData';
import type {
  AppState,
  Booking,
  Hotel,
  InventoryItem,
  RoomStatus,
  UserPreferences,
} from '../types';

const STATE_KEY = 'znajdzhotel:state:v1';
const PREFS_KEY = 'znajdzhotel:prefs:v1';

export const defaultPreferences: UserPreferences = {
  role: null,
  language: 'pl',
  theme: 'jasny',
  twoFactorEnabled: false,
};

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (!raw) return structuredClone(initialState);
    const parsed = JSON.parse(raw) as Partial<AppState>;
    // Merge with initial state so newly added collections never break old data.
    return { ...structuredClone(initialState), ...parsed };
  } catch {
    return structuredClone(initialState);
  }
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify(state));
  } catch {
    // Storage may be unavailable (private mode); the app still works in-memory.
  }
}

export function resetState(): AppState {
  localStorage.removeItem(STATE_KEY);
  return structuredClone(initialState);
}

export function loadPreferences(): UserPreferences {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return { ...defaultPreferences };
    return { ...defaultPreferences, ...(JSON.parse(raw) as Partial<UserPreferences>) };
  } catch {
    return { ...defaultPreferences };
  }
}

export function savePreferences(prefs: UserPreferences): void {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    /* no-op */
  }
}

export const uid = (prefix: string): string =>
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

// ---------------------------------------------------------------------------
// Pure state transformers. Each returns a new AppState (immutability first).
// ---------------------------------------------------------------------------

export function setRoomStatus(state: AppState, roomNumber: string, status: RoomStatus): AppState {
  return {
    ...state,
    rooms: state.rooms.map((r) => (r.number === roomNumber ? { ...r, status } : r)),
  };
}

export function checkInBooking(state: AppState, bookingId: string): AppState {
  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!booking) return state;
  return {
    ...state,
    bookings: state.bookings.map((b) =>
      b.id === bookingId ? { ...b, stayStatus: 'W trakcie pobytu' } : b,
    ),
    rooms: state.rooms.map((r) =>
      r.number === booking.roomNumber ? { ...r, status: 'Zajęty' } : r,
    ),
  };
}

export function checkOutBooking(state: AppState, bookingId: string): AppState {
  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!booking) return state;
  return {
    ...state,
    bookings: state.bookings.map((b) =>
      b.id === bookingId ? { ...b, stayStatus: 'Wymeldowano' } : b,
    ),
    rooms: state.rooms.map((r) =>
      r.number === booking.roomNumber ? { ...r, status: 'Do sprzątania' } : r,
    ),
  };
}

export function addBooking(state: AppState, booking: Booking): AppState {
  return { ...state, bookings: [booking, ...state.bookings] };
}

export function toggleFavorite(state: AppState, hotelId: string): AppState {
  const exists = state.favorites.includes(hotelId);
  return {
    ...state,
    favorites: exists
      ? state.favorites.filter((id) => id !== hotelId)
      : [...state.favorites, hotelId],
  };
}

export function addHotel(state: AppState, hotel: Hotel): AppState {
  return { ...state, hotels: [hotel, ...state.hotels] };
}

export function updateInventory(state: AppState, itemId: string, quantity: number): AppState {
  return {
    ...state,
    inventory: state.inventory.map((i: InventoryItem) =>
      i.id === itemId ? { ...i, quantity: Math.max(0, Math.min(i.capacity, quantity)) } : i,
    ),
  };
}

export function approveInvoice(state: AppState, invoiceId: string): AppState {
  return {
    ...state,
    invoices: state.invoices.map((inv) => {
      if (inv.id !== invoiceId) return inv;
      if (inv.status === 'do zatwierdzenia') return { ...inv, status: 'zatwierdzona' };
      if (inv.status === 'zatwierdzona') return { ...inv, status: 'wysłana do ERP' };
      return inv;
    }),
  };
}

export function setTicketStatus(
  state: AppState,
  ticketId: string,
  status: AppState['tickets'][number]['status'],
): AppState {
  return {
    ...state,
    tickets: state.tickets.map((t) => (t.id === ticketId ? { ...t, status } : t)),
  };
}

export function addTicket(state: AppState, ticket: AppState['tickets'][number]): AppState {
  return { ...state, tickets: [ticket, ...state.tickets] };
}

export function toggleSpecialRequest(state: AppState, requestId: string): AppState {
  return {
    ...state,
    specialRequests: state.specialRequests.map((sr) =>
      sr.id === requestId ? { ...sr, done: !sr.done } : sr,
    ),
  };
}
