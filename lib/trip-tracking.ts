/**
 * Yolculuk takibi: localStorage key ve tip.
 * Client-only.
 */

const STORAGE_KEY_PREFIX = 'trip-tracking-';

export type TripTrackingState = {
  tripId: string;
  startedAt: string; // ISO
  notifiedStopIds: string[];
};

export function getTripTrackingKey(tripId: string): string {
  return `${STORAGE_KEY_PREFIX}${tripId}`;
}

export function getTripTracking(tripId: string): TripTrackingState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(getTripTrackingKey(tripId));
    if (!raw) return null;
    const data = JSON.parse(raw) as TripTrackingState;
    return data.tripId === tripId ? data : null;
  } catch {
    return null;
  }
}

export function setTripTrackingStarted(tripId: string): TripTrackingState {
  const state: TripTrackingState = {
    tripId,
    startedAt: new Date().toISOString(),
    notifiedStopIds: [],
  };
  if (typeof window !== 'undefined') {
    localStorage.setItem(getTripTrackingKey(tripId), JSON.stringify(state));
  }
  return state;
}

export function markStopNotified(tripId: string, stopId: string): void {
  const current = getTripTracking(tripId);
  if (!current || current.notifiedStopIds.includes(stopId)) return;
  const next: TripTrackingState = {
    ...current,
    notifiedStopIds: [...current.notifiedStopIds, stopId],
  };
  if (typeof window !== 'undefined') {
    localStorage.setItem(getTripTrackingKey(tripId), JSON.stringify(next));
  }
}

export function clearTripTracking(tripId: string): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(getTripTrackingKey(tripId));
}
