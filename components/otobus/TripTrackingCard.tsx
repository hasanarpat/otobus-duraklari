'use client';

import type { RestStop } from '@/types';
import { useTripTracking } from '@/hooks/useTripTracking';
import { Button } from '@/components/ui';

type Props = {
  tripId: string;
  restStops: Pick<RestStop, 'id' | 'name' | 'estimatedMinutesFromStart'>[];
};

export function TripTrackingCard({ tripId, restStops }: Props) {
  const {
    isStarted,
    nextStop,
    minutesUntilNextStop,
    startTrip,
    endTrip,
    alertMessage,
    dismissAlert,
  } = useTripTracking(tripId, restStops);

  return (
    <section className="mb-6" aria-label="Yolculuk takibi">
      {alertMessage && (
        <div
          className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 dark:border-amber-700 dark:bg-amber-950/40"
          role="alert"
        >
          <p className="text-sm font-medium text-amber-900 dark:text-amber-100">
            {alertMessage}
          </p>
          <button
            type="button"
            onClick={dismissAlert}
            className="shrink-0 text-amber-700 hover:text-amber-900 dark:text-amber-300 dark:hover:text-amber-100"
            aria-label="Bildirimi kapat"
          >
            ✕
          </button>
        </div>
      )}

      <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
        {!isStarted ? (
          <>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-3">
              Yolculuk başladığında molaya 15 dakika kala bildirim alırsınız.
            </p>
            <Button onClick={startTrip} fullWidth>
              Yolculuğu başlat
            </Button>
          </>
        ) : (
          <>
            {nextStop && minutesUntilNextStop != null && minutesUntilNextStop > 0 ? (
              <p className="text-zinc-700 dark:text-zinc-300 text-sm mb-3">
                <span className="font-medium">Sıradaki mola:</span> {nextStop.name} — tahmini{' '}
                {minutesUntilNextStop} dk sonra
              </p>
            ) : (
              <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-3">
                Tüm molalar geçildi veya yolculuk bitti.
              </p>
            )}
            <Button variant="secondary" onClick={endTrip} fullWidth>
              Yolculuğu bitir
            </Button>
          </>
        )}
      </div>
    </section>
  );
}
