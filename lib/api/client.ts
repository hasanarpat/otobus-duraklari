import type { ApiError, ApiResponse } from '@/types';
import { isApiError } from '@/types';

const BASE = typeof window !== 'undefined' ? '' : process.env.NEXT_PUBLIC_APP_URL ?? '';

export async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { Accept: 'application/json' },
  });
  const json: ApiResponse<T> = await res.json();

  if (!res.ok) {
    const err = isApiError(json)
      ? json
      : ({ code: 'UNKNOWN', message: res.statusText } as ApiError);
    throw new Error(err.message);
  }

  if (isApiError(json)) throw new Error(json.message);
  return json.data;
}
