import { apiNotFound, apiSuccess } from '@/lib/api/response';
import {
  allRoutesWithStops,
  mockCompanies,
  mockTrips,
} from '@/lib/data/mock-bus';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string; routeSlug: string }> }
) {
  const { slug: companySlug, routeSlug } = await params;
  const company = mockCompanies.find((c) => c.slug === companySlug);
  if (!company) return apiNotFound('Firma bulunamadı');

  const route = allRoutesWithStops.find(
    (r) => r.companyId === company.id && r.slug === routeSlug
  );
  if (!route) return apiNotFound('Rota bulunamadı');

  const trips = mockTrips
    .filter((t) => t.routeId === route.id)
    .sort(
      (a, b) =>
        new Date(a.departureTime).getTime() - new Date(b.departureTime).getTime()
    );

  return apiSuccess(trips);
}
