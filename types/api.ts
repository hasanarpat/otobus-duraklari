/**
 * Ortak API response ve hata formatı.
 * Tüm endpoint'ler bu sözleşmeye uymalı.
 */

export type ApiSuccess<T> = {
  data: T;
};

export type ApiErrorDetail = {
  path: (string | number)[];
  message: string;
};

export type ApiError = {
  code: string;
  message: string;
  details?: ApiErrorDetail[];
  requestId?: string;
};

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

export function isApiError<T>(r: ApiResponse<T>): r is ApiError {
  return 'code' in r && 'message' in r && !('data' in r);
}
