'use client';

import type { PointOfInterest } from '@/lib/data/mock-car';
import type { RestStop } from '@/types';
import L from 'leaflet';
import { useEffect, useMemo } from 'react';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

type RouteMapWithPOIsProps = {
  restStops: Pick<RestStop, 'id' | 'name' | 'lat' | 'lng'>[];
  pois: Pick<PointOfInterest, 'id' | 'name' | 'type' | 'lat' | 'lng'>[];
  className?: string;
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
      map.fitBounds(bounds, { padding: [24, 24], maxZoom: 12 });
    }
  }, [map, bounds]);
  return null;
}

function createPinIcon(className: string) {
  return L.divIcon({
    className: 'custom-pin',
    html: `<span class="pin-dot ${className}"></span>`,
    iconSize: [24, 24],
    iconAnchor: [12, 24],
    popupAnchor: [0, -24],
  });
}

const tesisIcon = createPinIcon('pin-tesis');
const poiIcon = createPinIcon('pin-poi');

export function RouteMapWithPOIs({
  restStops,
  pois,
  className = '',
}: RouteMapWithPOIsProps) {
  const allPositions = useMemo(() => {
    const a = restStops.map((s) => [s.lat, s.lng] as [number, number]);
    const b = pois.map((p) => [p.lat, p.lng] as [number, number]);
    return [...a, ...b];
  }, [restStops, pois]);

  const hasPoints = restStops.length > 0 || pois.length > 0;
  const center: [number, number] =
    allPositions[0] ?? [39.9, 32.8];

  return (
    <div className={className}>
      <style>{`
        .custom-pin { background: none; border: none; }
        .pin-dot {
          width: 24px; height: 24px; border-radius: 50% 50% 50% 0;
          transform: rotate(-45deg);
          border: 2px solid white;
          box-shadow: 0 2px 6px rgba(0,0,0,0.3);
        }
        .pin-tesis { background: #f59e0b; }
        .pin-poi { background: #10b981; }
      `}</style>
      <MapContainer
        center={center}
        zoom={7}
        className="h-[320px] w-full rounded-xl z-0"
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
              <span className="font-medium text-amber-800 dark:text-amber-200">Dinlenme tesisi</span>
              <br />
              <span className="font-medium">{stop.name}</span>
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
              <span className="font-medium text-emerald-800 dark:text-emerald-200">
                {POI_TYPE_LABELS[poi.type]}
              </span>
              <br />
              <span className="font-medium">{poi.name}</span>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      <div className="mt-2 flex flex-wrap gap-4 text-xs text-zinc-500 dark:text-zinc-400">
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-amber-500" aria-hidden />
          Dinlenme tesisleri
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-emerald-500" aria-hidden />
          Görülecek yerler
        </span>
      </div>
    </div>
  );
}
