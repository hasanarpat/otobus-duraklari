import type { Company, Route, RestStop, Trip, TripWithStops } from '@/types';

/**
 * Mock veri: 2 firma, rotalar, seferler, molalar.
 * İleride DB veya scraping ile değiştirilecek.
 */

const restStopsIstanbulAnkara: RestStop[] = [
  {
    id: 'rs-ia-1',
    name: 'Bolu Dağı Tesisleri',
    address: 'Bolu Dağı Geçişi, Bolu',
    lat: 40.7356,
    lng: 31.6085,
    order: 1,
    estimatedMinutesFromStart: 180,
  },
  {
    id: 'rs-ia-2',
    name: 'Göynük Dinlenme Tesisi',
    address: 'Göynük Yolu, Bolu',
    lat: 40.3992,
    lng: 30.7864,
    order: 2,
    estimatedMinutesFromStart: 240,
  },
];

const restStopsIstanbulIzmir: RestStop[] = [
  {
    id: 'rs-iz-1',
    name: 'Susurluk Dinlenme Tesisi',
    address: 'Susurluk, Balıkesir',
    lat: 39.9132,
    lng: 28.1581,
    order: 1,
    estimatedMinutesFromStart: 210,
  },
  {
    id: 'rs-iz-2',
    name: 'Soma Molası',
    address: 'Soma, Manisa',
    lat: 39.1855,
    lng: 27.6092,
    order: 2,
    estimatedMinutesFromStart: 300,
  },
];

const routesKamilKoc: (Route & { restStops: RestStop[] })[] = [
  {
    id: 'route-kk-ia',
    companyId: 'kk',
    fromCity: 'İstanbul',
    toCity: 'Ankara',
    slug: 'istanbul-ankara',
    restStops: restStopsIstanbulAnkara,
  },
  {
    id: 'route-kk-iz',
    companyId: 'kk',
    fromCity: 'İstanbul',
    toCity: 'İzmir',
    slug: 'istanbul-izmir',
    restStops: restStopsIstanbulIzmir,
  },
];

const routesMetro: (Route & { restStops: RestStop[] })[] = [
  {
    id: 'route-m-ia',
    companyId: 'metro',
    fromCity: 'İstanbul',
    toCity: 'Ankara',
    slug: 'istanbul-ankara',
    restStops: restStopsIstanbulAnkara,
  },
];

export const mockCompanies: Company[] = [
  { id: 'kk', name: 'Kamil Koç', slug: 'kamil-koc' },
  { id: 'metro', name: 'Metro Turizm', slug: 'metro-turizm' },
];

export const allRoutesWithStops: (Route & { restStops: RestStop[] })[] = [
  ...routesKamilKoc,
  ...routesMetro,
];

export const mockRoutes = allRoutesWithStops.map(
  ({ restStops: _, ...r }) => r as Route
);

/** Route id -> rest stops */
export const mockRouteRestStops = Object.fromEntries(
  allRoutesWithStops.map((r) => [r.id, r.restStops])
);

/** Örnek seferler: bugün ve yarın için birkaç kalkış */
function buildTrips(): Trip[] {
  const trips: Trip[] = [];
  const routeIds = allRoutesWithStops.map((r) => r.id);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  routeIds.forEach((routeId, i) => {
    const route = allRoutesWithStops.find((r) => r.id === routeId)!;
    const duration =
      route.restStops.length > 0
        ? (route.restStops[route.restStops.length - 1]!.estimatedMinutesFromStart +
            60)
        : 360;
    ['08:00', '14:00', '20:00'].forEach((time, j) => {
      const dep = new Date(today);
      const [h, m] = time.split(':').map(Number);
      dep.setDate(dep.getDate() + (i + j) % 2);
      dep.setHours(h, m, 0, 0);
      trips.push({
        id: `trip-${routeId}-${i}-${j}`,
        routeId,
        departureTime: dep.toISOString(),
        durationMinutes: duration,
      });
    });
  });

  return trips;
}

export const mockTrips = buildTrips();

export function getRestStopsByRouteId(routeId: string): RestStop[] {
  return mockRouteRestStops[routeId] ?? [];
}

export function getRouteById(routeId: string): (Route & { restStops: RestStop[] }) | undefined {
  return allRoutesWithStops.find((r) => r.id === routeId);
}

export function getCompanyById(companyId: string): Company | undefined {
  return mockCompanies.find((c) => c.id === companyId);
}

export function getTripById(tripId: string): Trip | undefined {
  return mockTrips.find((t) => t.id === tripId);
}

export function getRoutesByCompanySlug(companySlug: string): Route[] {
  const company = mockCompanies.find((c) => c.slug === companySlug);
  if (!company) return [];
  return allRoutesWithStops
    .filter((r) => r.companyId === company.id)
    .map(({ restStops: _, ...r }) => r);
}

export function getRouteByCompanyAndSlug(
  companySlug: string,
  routeSlug: string
): Route | undefined {
  const company = mockCompanies.find((c) => c.slug === companySlug);
  if (!company) return undefined;
  return allRoutesWithStops.find(
    (r) => r.companyId === company.id && r.slug === routeSlug
  );
}

export function getTripsByCompanyAndRoute(
  companySlug: string,
  routeSlug: string
): Trip[] {
  const company = mockCompanies.find((c) => c.slug === companySlug);
  if (!company) return [];
  const route = allRoutesWithStops.find(
    (r) => r.companyId === company.id && r.slug === routeSlug
  );
  if (!route) return [];
  return mockTrips
    .filter((t) => t.routeId === route.id)
    .sort(
      (a, b) =>
        new Date(a.departureTime).getTime() -
        new Date(b.departureTime).getTime()
    );
}

export function getTripWithStops(tripId: string): TripWithStops | undefined {
  const trip = mockTrips.find((t) => t.id === tripId);
  if (!trip) return undefined;
  const routeWithStops = allRoutesWithStops.find((r) => r.id === trip.routeId);
  if (!routeWithStops) return undefined;
  const company = mockCompanies.find((c) => c.id === routeWithStops.companyId);
  if (!company) return undefined;
  return {
    ...trip,
    restStops: routeWithStops.restStops,
    route: {
      id: routeWithStops.id,
      companyId: routeWithStops.companyId,
      fromCity: routeWithStops.fromCity,
      toCity: routeWithStops.toCity,
      slug: routeWithStops.slug,
    },
    company,
  };
}

export function getRestStopById(id: string): RestStop | undefined {
  for (const route of allRoutesWithStops) {
    const stop = route.restStops.find((s) => s.id === id);
    if (stop) return stop;
  }
  return undefined;
}
