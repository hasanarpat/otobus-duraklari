import { PageContainer } from '@/components/layout';
import { CardLink } from '@/components/ui';
import { getRoutesByCompanySlug, mockCompanies } from '@/lib/data/mock-bus';
import { notFound } from 'next/navigation';

type Props = { params: Promise<{ companySlug: string }> };

export default async function OtobusCompanyPage({ params }: Props) {
  const { companySlug } = await params;
  const company = mockCompanies.find((c) => c.slug === companySlug);
  if (!company) notFound();

  const routes = getRoutesByCompanySlug(companySlug);

  return (
    <PageContainer className="pt-6">
      <h1 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-1 text-xl">
        Rota seçin
      </h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6 text-sm">
        {company.name} — gideceğiniz güzergâhı seçin.
      </p>

      <nav
        className="flex flex-col gap-3"
        aria-label="Rota listesi"
      >
        {routes.map((route) => (
          <CardLink
            key={route.id}
            href={`/otobus/${companySlug}/${route.slug}`}
            className="flex items-center justify-between py-4"
            aria-label={`${route.fromCity} - ${route.toCity} rotası`}
          >
            <span className="font-medium text-zinc-900 dark:text-zinc-100">
              {route.fromCity} → {route.toCity}
            </span>
            <span className="text-zinc-400 dark:text-zinc-500" aria-hidden>
              →
            </span>
          </CardLink>
        ))}
      </nav>
    </PageContainer>
  );
}
