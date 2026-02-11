'use client';

import type { RestStop } from '@/types';
import dynamic from 'next/dynamic';

const RestStopsMap = dynamic(
  () => import('./RestStopsMap').then((m) => ({ default: m.RestStopsMap })),
  {
    ssr: false,
    loading: () => (
      <div className="h-[280px] w-full rounded-xl bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
    ),
  }
);

type Props = {
  restStops: Pick<RestStop, 'id' | 'name' | 'lat' | 'lng' | 'order'>[];
};

export function RestStopsMapClient({ restStops }: Props) {
  return <RestStopsMap restStops={restStops} />;
}
