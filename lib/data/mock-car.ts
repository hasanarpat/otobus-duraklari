import type { RestStop } from '@/types';

/**
 * Şahsi araç rotası için önerilen tesisler ve POI'ler.
 * İleride Directions API + Places ile değiştirilecek.
 */

export type PointOfInterest = {
  id: string;
  name: string;
  type: 'historic' | 'museum' | 'nature' | 'viewpoint';
  address?: string | null;
  lat: number;
  lng: number;
  description?: string | null;
};

/** Tüm mock tesisler (otobüs verisinden türetilebilir). */
const allRestStops: RestStop[] = [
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

/** Rota üzerinde önerilen görülecek yerler (mock). */
export const mockPOIs: PointOfInterest[] = [
  {
    id: 'poi-bolu-1',
    name: 'Bolu Dağı Tabiat Parkı',
    type: 'nature',
    address: 'Bolu',
    lat: 40.72,
    lng: 31.58,
    description: 'Yeşil alan ve manzara.',
  },
  {
    id: 'poi-goynuk',
    name: 'Göynük Evleri',
    type: 'historic',
    address: 'Göynük, Bolu',
    lat: 40.4,
    lng: 30.79,
    description: 'Tarihî Osmanlı evleri.',
  },
  {
    id: 'poi-susurluk',
    name: 'Susurluk Ayranı',
    type: 'viewpoint',
    address: 'Susurluk, Balıkesir',
    lat: 39.92,
    lng: 28.16,
    description: 'Ünlü Susurluk ayranı durağı.',
  },
];

/**
 * Kalkış–varışa göre önerilen dinlenme tesisleri.
 * Şimdilik tüm tesisleri döndürüyor; ileride rota üzeri filtre.
 */
export function getSuggestedRestStops(
  _from: string,
  _to: string
): RestStop[] {
  return allRestStops.map((s, i) => ({ ...s, order: i + 1 }));
}

/**
 * Rota için önerilen görülecek yerler.
 */
export function getSuggestedPOIs(_from: string, _to: string): PointOfInterest[] {
  return mockPOIs;
}
