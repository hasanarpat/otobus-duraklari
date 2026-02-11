'use client';

import type { PointOfInterest } from '@/lib/data/mock-car';
import type { RestStop } from '@/types';
import dynamic from 'next/dynamic';

const FullPageRouteMap = dynamic(
  () =>
    import('./FullPageRouteMap').then((m) => ({ default: m.FullPageRouteMap })),
  {
    ssr: false,
    loading: () => (
      <div className="fixed inset-0 z-20 flex items-center justify-center bg-zinc-950">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/30 border-t-white" aria-hidden />
      </div>
    ),
  }
);

type Props = {
  restStops: Pick<RestStop, 'id' | 'name' | 'lat' | 'lng'>[];
  pois: Pick<PointOfInterest, 'id' | 'name' | 'type' | 'lat' | 'lng'>[];
  fromLabel: string;
  toLabel: string;
  backHref: string;
};

export function FullPageRouteMapClient(props: Props) {
  return <FullPageRouteMap {...props} />;
}
