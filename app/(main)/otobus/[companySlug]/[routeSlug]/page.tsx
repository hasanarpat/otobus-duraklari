import { PageContainer } from '@/components/layout';
import { CardLink } from '@/components/ui';
import {
  getRouteByCompanyAndSlug,
  getTripsByCompanyAndRoute,
  mockCompanies,
} from '@/lib/data/mock-bus';
import { notFound } from 'next/navigation';

type Props = { params: Promise<{ companySlug: string; routeSlug: string }> };

function formatTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleTimeString('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  const today = new Date();
  const isToday =
    d.getDate() === today.getDate() &&
    d.getMonth() === today.getMonth() &&
    d.getFullYear() === today.getFullYear();
  if (isToday) return 'Bugün';
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const isTomorrow =
    d.getDate() === tomorrow.getDate() &&
    d.getMonth() === tomorrow.getMonth() &&
    d.getFullYear() === tomorrow.getFullYear();
  if (isTomorrow) return 'Yarın';
  return d.toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'short',
  });
}

export default async function OtobusTripsPage({ params }: Props) {
  const { companySlug, routeSlug } = await params;
  const company = mockCompanies.find((c) => c.slug === companySlug);
  if (!company) notFound();

  const route = getRouteByCompanyAndSlug(companySlug, routeSlug);
  const trips = getTripsByCompanyAndRoute(companySlug, routeSlug);
  if (!route || trips.length === 0) notFound();

  const routeLabel = `${route.fromCity} – ${route.toCity}`;

  return (
    <PageContainer className="pt-6">
      <h1 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-1 text-xl">
        Sefer seçin
      </h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6 text-sm">
        {company.name} — {routeLabel}
      </p>

      <nav
        className="flex flex-col gap-3"
        aria-label="Sefer listesi"
      >
        {trips.map((trip) => (
          <CardLink
            key={trip.id}
            href={`/otobus/sefer/${trip.id}`}
            className="flex items-center justify-between py-4"
            aria-label={`${formatDate(trip.departureTime)} ${formatTime(trip.departureTime)} seferi`}
          >
            <div>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">
                {formatTime(trip.departureTime)}
              </span>
              <span className="ml-2 text-sm text-zinc-500 dark:text-zinc-400">
                {formatDate(trip.departureTime)}
              </span>
            </div>
            <span className="text-sm text-zinc-500 dark:text-zinc-400">
              ~{Math.round(trip.durationMinutes / 60)} sa
            </span>
          </CardLink>
        ))}
      </nav>
    </PageContainer>
  );
}
