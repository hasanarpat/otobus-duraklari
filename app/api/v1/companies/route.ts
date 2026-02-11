import { apiSuccess } from '@/lib/api/response';
import { mockCompanies } from '@/lib/data/mock-bus';

export async function GET() {
  return apiSuccess(mockCompanies);
}
