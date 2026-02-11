import { PageContainer } from '@/components/layout';
import { Card } from '@/components/ui';
import { getRestStopById } from '@/lib/data/mock-bus';
import { notFound } from 'next/navigation';

type Props = { params: Promise<{ id: string }> };

function formatDuration(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (m === 0) return `${h} sa`;
  return `${h} sa ${m} dk`;
}

export default async function TesisPage({ params }: Props) {
  const { id } = await params;
  const tesis = getRestStopById(id);
  if (!tesis) notFound();

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    tesis.address ? `${tesis.name}, ${tesis.address}` : `${tesis.lat},${tesis.lng}`
  )}`;

  return (
    <PageContainer className="pt-6">
      <h1 className="font-semibold text-zinc-900 dark:text-zinc-100 text-xl">
        {tesis.name}
      </h1>
      {tesis.address && (
        <p className="text-zinc-600 dark:text-zinc-400 text-sm mt-1">
          {tesis.address}
        </p>
      )}

      <div className="mt-6 space-y-4">
        <Card className="py-4">
          <p className="text-zinc-500 dark:text-zinc-400 text-sm">
            Tahmini mola süresi: kalkıştan {formatDuration(tesis.estimatedMinutesFromStart)} sonra
          </p>
        </Card>

        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-xl border border-zinc-200 bg-white px-4 py-3 text-center font-medium text-zinc-900 shadow-sm transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
        >
          Haritada aç
        </a>
      </div>

      <section className="mt-8" aria-labelledby="yorumlar-heading">
        <h2 id="yorumlar-heading" className="font-medium text-zinc-900 dark:text-zinc-100 mb-3 text-sm uppercase tracking-wide">
          Yorumlar
        </h2>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm">
          Yorum eklemek için giriş yapmanız gerekiyor. Bu özellik yakında eklenecek.
        </p>
      </section>
    </PageContainer>
  );
}
