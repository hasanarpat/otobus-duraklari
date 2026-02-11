import { apiNotFound, apiSuccess } from '@/lib/api/response';
import { allRoutesWithStops, mockCompanies } from '@/lib/data/mock-bus';
import type { Route } from '@/types';

type Params = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, { params }: Params) {
  const { slug } = await params;
  const company = mockCompanies.find((c) => c.slug === slug);
  if (!company) return apiNotFound('Firma bulunamadı');

  const routes: Route[] = allRoutesWithStops
    .filter((r) => r.companyId === company.id)
    .map(({ restStops: _, ...r }) => r);

  return apiSuccess(routes);
}
