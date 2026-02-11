import { FullPageRouteMapClient } from '@/components/map';
import { getSuggestedPOIs, getSuggestedRestStops } from '@/lib/data/mock-car';
import { redirect } from 'next/navigation';

type Props = { searchParams: Promise<{ from?: string; to?: string }> };

export default async function ArabaRotaHaritaPage({ searchParams }: Props) {
  const { from = '', to = '' } = await searchParams;
  const fromDecoded = decodeURIComponent(from);
  const toDecoded = decodeURIComponent(to);

  if (!fromDecoded || !toDecoded) {
    redirect('/araba');
  }

  const restStops = getSuggestedRestStops(fromDecoded, toDecoded);
  const pois = getSuggestedPOIs(fromDecoded, toDecoded);
  const backHref = `/araba/rota?from=${encodeURIComponent(fromDecoded)}&to=${encodeURIComponent(toDecoded)}`;

  return (
    <FullPageRouteMapClient
      restStops={restStops}
      pois={pois}
      fromLabel={fromDecoded}
      toLabel={toDecoded}
      backHref={backHref}
    />
  );
}
