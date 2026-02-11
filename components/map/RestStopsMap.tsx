'use client';

import type { RestStop } from '@/types';
import L from 'leaflet';
import { useEffect, useMemo } from 'react';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

type RestStopsMapProps = {
  restStops: Pick<RestStop, 'id' | 'name' | 'lat' | 'lng' | 'order'>[];
  className?: string;
};

function FitBounds({ positions }: { positions: [number, number][] }) {
  const map = useMap();
  const bounds = useMemo(() => {
    if (positions.length === 0) return null;
    return L.latLngBounds(positions);
  }, [positions]);

  useEffect(() => {
    if (bounds) {
      map.fitBounds(bounds, { padding: [24, 24], maxZoom: 10 });
    }
  }, [map, bounds]);
  return null;
}

const defaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

export function RestStopsMap({ restStops, className = '' }: RestStopsMapProps) {
  const positions = useMemo(
    () => restStops.map((s) => [s.lat, s.lng] as [number, number]),
    [restStops]
  );

  if (restStops.length === 0) return null;

  const center: [number, number] = positions[0] ?? [39.9, 32.8];

  return (
    <div className={className}>
      <MapContainer
        center={center}
        zoom={7}
        className="h-[280px] w-full rounded-xl z-0"
        scrollWheelZoom
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FitBounds positions={positions} />
        {restStops.map((stop) => (
          <Marker
            key={stop.id}
            position={[stop.lat, stop.lng]}
            icon={defaultIcon}
          >
            <Popup>
              <span className="font-medium">{stop.name}</span>
              <br />
              <span className="text-zinc-500 text-sm">Mola {stop.order}</span>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
