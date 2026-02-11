import { PageContainer } from '@/components/layout';
import { CardLink } from '@/components/ui';
import { APP_NAME, ROUTES } from '@/lib/constants';

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <PageContainer className="flex min-h-screen flex-col justify-center pt-12">
        <h1 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-1 text-2xl tracking-tight">
          {APP_NAME}
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 mb-8 text-base">
          Yolculuk tipinizi seçin
        </p>

        <nav className="flex flex-col gap-4" aria-label="Yolculuk tipi seçimi">
          <CardLink
            href={ROUTES.bus}
            className="flex items-center gap-4 py-6"
            aria-label="Şehirler arası otobüs yolculuğu"
          >
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-2xl dark:bg-amber-900/40"
              aria-hidden
            >
              🚌
            </span>
            <div className="text-left">
              <span className="block font-semibold text-zinc-900 dark:text-zinc-100">
                Şehirler arası otobüs
              </span>
              <span className="block text-sm text-zinc-500 dark:text-zinc-400">
                Firma ve rota seçin, molaları takip edin
              </span>
            </div>
          </CardLink>

          <CardLink
            href={ROUTES.car}
            className="flex items-center gap-4 py-6"
            aria-label="Şahsi araçla yolculuk"
          >
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-2xl dark:bg-emerald-900/40"
              aria-hidden
            >
              🚗
            </span>
            <div className="text-left">
              <span className="block font-semibold text-zinc-900 dark:text-zinc-100">
                Şahsi araçla yolculuk
              </span>
              <span className="block text-sm text-zinc-500 dark:text-zinc-400">
                Rota oluşturun, tesis ve görülecek yerleri keşfedin
              </span>
            </div>
          </CardLink>
        </nav>
      </PageContainer>
    </div>
  );
}
