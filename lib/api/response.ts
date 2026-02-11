import { NextResponse } from 'next/server';
import type { ApiError } from '@/types';

export function apiSuccess<T>(data: T, status = 200) {
  return NextResponse.json({ data }, { status });
}

export function apiError(
  code: string,
  message: string,
  status: number,
  details?: ApiError['details'],
  requestId?: string
) {
  const body: ApiError = { code, message };
  if (details) body.details = details;
  if (requestId) body.requestId = requestId;
  return NextResponse.json(body, { status });
}

export function apiNotFound(message = 'Kayıt bulunamadı') {
  return apiError('NOT_FOUND', message, 404);
}
