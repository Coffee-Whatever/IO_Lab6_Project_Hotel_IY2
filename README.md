# ZnajdzHotel.pl

Interaktywny, w pełni kliencki prototyp PWA do rezerwacji i zarządzania hotelami,
zbudowany na potrzeby modułu laboratoryjnego z inżynierii oprogramowania.

System łączy publiczne funkcje rezerwacyjne dla klientów z wewnętrznymi operacjami
hotelowymi i obsługuje trzy role: **Klient/Gość**, **Pracownik recepcji** oraz
**Menadżer hotelu**. Cały interfejs jest w języku polskim.

## Stos technologiczny

- React 18 + Vite
- TypeScript (strict)
- React Router v6
- Tailwind CSS
- lucide-react
- Stan globalny synchronizowany z `localStorage` (brak prawdziwego backendu)

## Uruchomienie

```bash
npm install
npm run dev
```

Aplikacja wystartuje pod adresem `http://localhost:5173/`. Na ekranie startowym wybierz
rolę, aby rozpocząć (mechanizmy logowania są celowo pominięte na potrzeby demonstracji).

## Skrypty

| Skrypt | Opis |
| --- | --- |
| `npm run dev` | Serwer deweloperski Vite (HMR) |
| `npm run build` | Sprawdzenie typów (`tsc -b`) i build produkcyjny |
| `npm run preview` | Podgląd buildu produkcyjnego |
| `npm run lint` | Analiza statyczna ESLint |

## Persystencja danych

Globalny stan (hotele, pokoje, magazyn, faktury, rezerwacje) jest przechowywany w pamięci
React i zapisywany w `localStorage`. Dzięki temu zmiany w panelach pracownika/menadżera są
natychmiast widoczne w interfejsie klienta i utrzymują się po odświeżeniu strony. Dane można
zresetować przyciskiem „Zresetuj dane demonstracyjne” w profilu klienta.

## Zgodność

- **RODO/GDPR** — wymagana zgoda na przetwarzanie danych w procesie rezerwacji i profilu.
- **Dyrektywa Omnibus** — wyświetlanie najniższej ceny z ostatnich 30 dni przy ofertach.
