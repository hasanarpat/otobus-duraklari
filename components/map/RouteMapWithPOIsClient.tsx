'use client';

import type { PointOfInterest } from '@/lib/data/mock-car';
import type { RestStop } from '@/types';
import dynamic from 'next/dynamic';

const RouteMapWithPOIs = dynamic(
  () =>
    import('./RouteMapWithPOIs').then((m) => ({ default: m.RouteMapWithPOIs })),
  {
    ssr: false,
    loading: () => (
      <div className="h-[320px] w-full rounded-xl bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
    ),
  }
);

type Props = {
  restStops: Pick<RestStop, 'id' | 'name' | 'lat' | 'lng'>[];
  pois: Pick<PointOfInterest, 'id' | 'name' | 'type' | 'lat' | 'lng'>[];
};

export function RouteMapWithPOIsClient({ restStops, pois }: Props) {
  return <RouteMapWithPOIs restStops={restStops} pois={pois} />;
}
