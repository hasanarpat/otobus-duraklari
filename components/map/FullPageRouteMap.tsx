'use client';

import type { PointOfInterest } from '@/lib/data/mock-car';
import type { RestStop } from '@/types';
import L from 'leaflet';
import Link from 'next/link';
import { useEffect, useMemo } from 'react';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

type FullPageRouteMapProps = {
  restStops: Pick<RestStop, 'id' | 'name' | 'lat' | 'lng'>[];
  pois: Pick<PointOfInterest, 'id' | 'name' | 'type' | 'lat' | 'lng'>[];
  fromLabel: string;
  toLabel: string;
  backHref: string;
};

const POI_TYPE_LABELS: Record<PointOfInterest['type'], string> = {
  historic: 'Tarihî',
  museum: 'Müze',
  nature: 'Doğa',
  viewpoint: 'Manzara',
};

function FitBounds({ positions }: { positions: [number, number][] }) {
  const map = useMap();
  const bounds = useMemo(() => {
    if (positions.length === 0) return null;
    return L.latLngBounds(positions);
  }, [positions]);

  useEffect(() => {
    if (bounds) {
      map.fitBounds(bounds, { padding: [80, 24], maxZoom: 12 });
    }
  }, [map, bounds]);
  return null;
}

function createPinIcon(className: string) {
  return L.divIcon({
    className: 'custom-pin',
    html: `<span class="pin-dot ${className}"></span>`,
    iconSize: [28, 28],
    iconAnchor: [14, 28],
    popupAnchor: [0, -28],
  });
}

const tesisIcon = createPinIcon('pin-tesis');
const poiIcon = createPinIcon('pin-poi');

export function FullPageRouteMap({
  restStops,
  pois,
  fromLabel,
  toLabel,
  backHref,
}: FullPageRouteMapProps) {
  const allPositions = useMemo(() => {
    const a = restStops.map((s) => [s.lat, s.lng] as [number, number]);
    const b = pois.map((p) => [p.lat, p.lng] as [number, number]);
    return [...a, ...b];
  }, [restStops, pois]);

  const hasPoints = restStops.length > 0 || pois.length > 0;
  const center: [number, number] = allPositions[0] ?? [39.9, 32.8];

  return (
    <div className="fixed inset-0 z-20 flex flex-col bg-zinc-950">
      <style>{`
        .full-page-map .leaflet-container { font-family: inherit; }
        .full-page-map .custom-pin { background: none; border: none; }
        .full-page-map .pin-dot {
          width: 28px; height: 28px; border-radius: 50% 50% 50% 0;
          transform: rotate(-45deg);
          border: 3px solid white;
          box-shadow: 0 3px 10px rgba(0,0,0,0.4);
        }
        .full-page-map .pin-tesis { background: #f59e0b; }
        .full-page-map .pin-poi { background: #10b981; }
        .full-page-map .leaflet-popup-content-wrapper { border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.2); }
        .full-page-map .leaflet-popup-content { margin: 10px 14px; font-size: 14px; }
      `}</style>

      <div className="full-page-map relative flex-1 min-h-0">
        <MapContainer
          center={center}
          zoom={7}
          className="h-full w-full"
          scrollWheelZoom
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {hasPoints && <FitBounds positions={allPositions} />}
          {restStops.map((stop) => (
            <Marker
              key={`tesis-${stop.id}`}
              position={[stop.lat, stop.lng]}
              icon={tesisIcon}
            >
              <Popup>
                <span className="font-medium text-amber-700">Dinlenme tesisi</span>
                <br />
                <span className="font-semibold text-zinc-900">{stop.name}</span>
              </Popup>
            </Marker>
          ))}
          {pois.map((poi) => (
            <Marker
              key={`poi-${poi.id}`}
              position={[poi.lat, poi.lng]}
              icon={poiIcon}
            >
              <Popup>
                <span className="font-medium text-emerald-700">
                  {POI_TYPE_LABELS[poi.type]}
                </span>
                <br />
                <span className="font-semibold text-zinc-900">{poi.name}</span>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      <div className="absolute left-0 top-0 right-0 p-4 flex items-start justify-between gap-3 pointer-events-none">
        <div className="pointer-events-auto flex flex-col gap-2">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 rounded-xl bg-white/95 px-4 py-2.5 text-sm font-medium text-zinc-900 shadow-lg backdrop-blur hover:bg-white dark:bg-zinc-900/95 dark:text-zinc-100 dark:hover:bg-zinc-800"
          >
            ← Rota sayfasına dön
          </Link>
          <div className="rounded-xl bg-white/95 px-3 py-2 shadow-lg backdrop-blur dark:bg-zinc-900/95">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Rota</p>
            <p className="font-semibold text-zinc-900 dark:text-zinc-100 text-sm">
              {fromLabel} → {toLabel}
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-4 right-4 flex justify-center pointer-events-none sm:left-auto sm:right-6 sm:justify-end">
        <div className="pointer-events-auto flex gap-4 rounded-xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur dark:bg-zinc-900/95">
          <span className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
            <span className="h-3.5 w-3.5 rounded-full bg-amber-500 shadow-sm" aria-hidden />
            Dinlenme tesisleri
          </span>
          <span className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
            <span className="h-3.5 w-3.5 rounded-full bg-emerald-500 shadow-sm" aria-hidden />
            Görülecek yerler
          </span>
        </div>
      </div>
    </div>
  );
}
