import { PageContainer } from '@/components/layout';
import { RouteMapWithPOIsClient } from '@/components/map';
import { Card } from '@/components/ui';
import { ROUTES } from '@/lib/constants';
import {
  getSuggestedPOIs,
  getSuggestedRestStops,
  type PointOfInterest,
} from '@/lib/data/mock-car';
import Link from 'next/link';

type Props = { searchParams: Promise<{ from?: string; to?: string }> };

const POI_TYPE_LABELS: Record<PointOfInterest['type'], string> = {
  historic: 'Tarihî',
  museum: 'Müze',
  nature: 'Doğa',
  viewpoint: 'Manzara',
};

export default async function ArabaRotaPage({ searchParams }: Props) {
  const { from = '', to = '' } = await searchParams;
  const fromDecoded = decodeURIComponent(from);
  const toDecoded = decodeURIComponent(to);

  if (!fromDecoded || !toDecoded) {
    return (
      <PageContainer className="pt-6">
        <p className="text-zinc-600 dark:text-zinc-400 text-sm">
          Kalkış ve varış noktası gerekli. <Link href="/araba" className="text-zinc-900 dark:text-zinc-100 underline">Geri dön</Link>.
        </p>
      </PageContainer>
    );
  }

  const restStops = getSuggestedRestStops(fromDecoded, toDecoded);
  const pois = getSuggestedPOIs(fromDecoded, toDecoded);

  return (
    <PageContainer className="pt-6">
      <div className="mb-6">
        <h1 className="font-semibold text-zinc-900 dark:text-zinc-100 text-xl">
          Rota: {fromDecoded} → {toDecoded}
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 text-sm mt-1">
          Önerilen dinlenme tesisleri ve görülecek yerler.
        </p>
      </div>

      <section className="mb-6" aria-label="Harita">
        <h2 className="font-medium text-zinc-900 dark:text-zinc-100 mb-3 text-sm uppercase tracking-wide">
          Harita
        </h2>
        <RouteMapWithPOIsClient restStops={restStops} pois={pois} />
        <Link
          href={`/araba/rota/harita?from=${encodeURIComponent(fromDecoded)}&to=${encodeURIComponent(toDecoded)}`}
          className="mt-3 flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-zinc-300 py-4 text-sm font-medium text-zinc-700 transition-colors hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-800 dark:border-zinc-600 dark:text-zinc-300 dark:hover:border-emerald-600 dark:hover:bg-emerald-950/30 dark:hover:text-emerald-300"
        >
          <span aria-hidden>🗺</span>
          Tam sayfa harita
        </Link>
      </section>

      <section className="mb-8" aria-labelledby="tesisler-heading">
        <h2 id="tesisler-heading" className="font-medium text-zinc-900 dark:text-zinc-100 mb-3 text-sm uppercase tracking-wide">
          Dinlenme tesisleri
        </h2>
        <ul className="flex flex-col gap-3">
          {restStops.map((stop) => (
            <li key={stop.id}>
              <Link href={ROUTES.tesis(stop.id)} className="block">
                <Card className="py-4 transition-colors hover:border-emerald-300 dark:hover:border-emerald-700">
                  <p className="font-medium text-zinc-900 dark:text-zinc-100">
                    {stop.name}
                  </p>
                  {stop.address && (
                    <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-0.5">
                      {stop.address}
                    </p>
                  )}
                  <span className="text-zinc-400 dark:text-zinc-500 mt-1 inline-block text-xs">
                    →
                  </span>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="poi-heading">
        <h2 id="poi-heading" className="font-medium text-zinc-900 dark:text-zinc-100 mb-3 text-sm uppercase tracking-wide">
          Görülecek yerler
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-4">
          Rota üzerinde mutlaka görmenizi önerdiğimiz tarihî, kültürel ve doğal noktalar. İsterseniz rotaya durak olarak ekleyebilirsiniz.
        </p>
        <ul className="flex flex-col gap-3">
          {pois.map((poi) => (
            <li key={poi.id}>
              <Card className="py-4">
                <div className="flex gap-3">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-sm font-medium text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200"
                    aria-hidden
                  >
                    {poi.type === 'historic' ? '🏛' : poi.type === 'nature' ? '🌲' : poi.type === 'museum' ? '🖼' : '👁'}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-zinc-900 dark:text-zinc-100">
                      {poi.name}
                    </p>
                    <p className="text-zinc-500 dark:text-zinc-400 text-xs mt-0.5">
                      {POI_TYPE_LABELS[poi.type]}
                      {poi.address && ` · ${poi.address}`}
                    </p>
                    {poi.description && (
                      <p className="text-zinc-600 dark:text-zinc-400 text-sm mt-1">
                        {poi.description}
                      </p>
                    )}
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(poi.lat + ',' + poi.lng)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:underline"
                    >
                      Haritada aç
                    </a>
                  </div>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </PageContainer>
  );
}
