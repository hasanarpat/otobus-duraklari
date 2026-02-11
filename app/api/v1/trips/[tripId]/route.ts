import { apiNotFound, apiSuccess } from '@/lib/api/response';
import {
  allRoutesWithStops,
  mockCompanies,
  mockTrips,
} from '@/lib/data/mock-bus';
import type { TripWithStops } from '@/types';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ tripId: string }> }
) {
  const { tripId } = await params;
  const trip = mockTrips.find((t) => t.id === tripId);
  if (!trip) return apiNotFound('Sefer bulunamadı');

  const routeWithStops = allRoutesWithStops.find((r) => r.id === trip.routeId);
  if (!routeWithStops) return apiNotFound('Rota bulunamadı');

  const company = mockCompanies.find((c) => c.id === routeWithStops.companyId);
  if (!company) return apiNotFound('Firma bulunamadı');

  const result: TripWithStops = {
    ...trip,
    restStops: routeWithStops.restStops,
    route: {
      id: routeWithStops.id,
      companyId: routeWithStops.companyId,
      fromCity: routeWithStops.fromCity,
      toCity: routeWithStops.toCity,
      slug: routeWithStops.slug,
    },
    company,
  };

  return apiSuccess(result);
}
