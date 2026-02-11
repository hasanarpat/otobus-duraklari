import { PageContainer } from '@/components/layout';
import { CardLink } from '@/components/ui';
import { mockCompanies } from '@/lib/data/mock-bus';

export default function OtobusPage() {
  return (
    <PageContainer className="pt-6">
      <h1 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-1 text-xl">
        Firma seçin
      </h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6 text-sm">
        Yolculuk yapacağınız otobüs firmasını seçin.
      </p>

      <nav
        className="flex flex-col gap-3"
        aria-label="Otobüs firmaları listesi"
      >
        {mockCompanies.map((company) => (
          <CardLink
            key={company.id}
            href={`/otobus/${company.slug}`}
            className="flex items-center gap-4 py-4"
            aria-label={`${company.name} ile devam et`}
          >
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-lg dark:bg-amber-900/40"
              aria-hidden
            >
              🚌
            </span>
            <span className="font-medium text-zinc-900 dark:text-zinc-100">
              {company.name}
            </span>
          </CardLink>
        ))}
      </nav>
    </PageContainer>
  );
}
