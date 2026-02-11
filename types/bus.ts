/**
 * Otobüs akışı domain tipleri.
 * İleride çok ülke için countryCode eklenebilir.
 */

export type Company = {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string | null;
};

export type Route = {
  id: string;
  companyId: string;
  fromCity: string;
  toCity: string;
  slug: string;
};

export type RestStop = {
  id: string;
  name: string;
  address?: string | null;
  lat: number;
  lng: number;
  placeId?: string | null;
  /** Sıra (1 tabanlı) */
  order: number;
  /** Tahmini varış süresi (dakika, kalkıştan itibaren) */
  estimatedMinutesFromStart: number;
};

export type Trip = {
  id: string;
  routeId: string;
  /** Sefer kalkış saati (ISO string) */
  departureTime: string;
  /** Toplam tahmini süre (dakika) */
  durationMinutes: number;
};

export type TripWithStops = Trip & {
  restStops: RestStop[];
  route: Route;
  company: Company;
};
