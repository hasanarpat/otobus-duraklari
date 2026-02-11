import { PageContainer } from '@/components/layout';
import { RestStopsMapClient } from '@/components/map';
import { TripTrackingCard } from '@/components/otobus';
import { Card } from '@/components/ui';
import { getTripWithStops } from '@/lib/data/mock-bus';
import { ROUTES } from '@/lib/constants';
import { notFound } from 'next/navigation';
import Link from 'next/link';

type Props = { params: Promise<{ tripId: string }> };

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatDuration(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (m === 0) return `${h} sa`;
  return `${h} sa ${m} dk`;
}

export default async function OtobusSeferPage({ params }: Props) {
  const { tripId } = await params;
  const trip = getTripWithStops(tripId);
  if (!trip) notFound();

  return (
    <PageContainer className="pt-6">
      <div className="mb-6">
        <h1 className="font-semibold text-zinc-900 dark:text-zinc-100 text-xl">
          {trip.company.name}
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 text-sm mt-0.5">
          {trip.route.fromCity} → {trip.route.toCity}
        </p>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1">
          Kalkış: {formatTime(trip.departureTime)} · Tahmini {formatDuration(trip.durationMinutes)}
        </p>
      </div>

      <TripTrackingCard tripId={tripId} restStops={trip.restStops} />

      <section className="mb-6" aria-label="Harita">
        <h2 className="font-medium text-zinc-900 dark:text-zinc-100 mb-3 text-sm uppercase tracking-wide">
          Molalar (harita)
        </h2>
        <RestStopsMapClient restStops={trip.restStops} />
      </section>

      <h2 className="font-medium text-zinc-900 dark:text-zinc-100 mb-3 text-sm uppercase tracking-wide">
        Molalar
      </h2>
      <ul className="flex flex-col gap-3" aria-label="Dinlenme tesisleri listesi">
        {trip.restStops.map((stop, index) => (
          <li key={stop.id}>
            <Link href={ROUTES.tesis(stop.id)} className="block">
              <Card className="py-4 transition-colors hover:border-amber-300 dark:hover:border-amber-700">
                <div className="flex gap-3">
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-100 text-sm font-medium text-amber-800 dark:bg-amber-900/50 dark:text-amber-200"
                    aria-hidden
                  >
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-zinc-900 dark:text-zinc-100">
                      {stop.name}
                    </p>
                    {stop.address && (
                      <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-0.5">
                        {stop.address}
                      </p>
                    )}
                    <p className="text-zinc-500 dark:text-zinc-400 text-xs mt-1">
                      Tahmini varış: kalkıştan {formatDuration(stop.estimatedMinutesFromStart)} sonra
                    </p>
                  </div>
                  <span className="text-zinc-400 dark:text-zinc-500 self-center" aria-hidden>
                    →
                  </span>
                </div>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </PageContainer>
  );
}
