/**
 * Uygulama sabitleri.
 */

export const APP_NAME = 'Yolculuk Molası';

export const ROUTES = {
  home: '/',
  bus: '/otobus',
  car: '/araba',
  tesis: (id: string) => `/tesis/${id}`,
} as const;
