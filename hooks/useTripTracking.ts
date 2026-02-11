'use client';

import type { RestStop } from '@/types';
import {
  clearTripTracking,
  getTripTracking,
  markStopNotified,
  setTripTrackingStarted,
} from '@/lib/trip-tracking';
import { useCallback, useEffect, useState } from 'react';

const CHECK_INTERVAL_MS = 60_000; // 1 dakika
const NOTIFY_WHEN_MINUTES_LEFT = 15;

type TripTracking = {
  isStarted: boolean;
  startedAt: string | null;
  nextStop: RestStopMinimal | null;
  minutesUntilNextStop: number | null;
  startTrip: () => void;
  endTrip: () => void;
  alertMessage: string | null;
  dismissAlert: () => void;
};

type RestStopMinimal = Pick<RestStop, 'id' | 'name' | 'estimatedMinutesFromStart'>;

export function useTripTracking(
  tripId: string,
  restStops: RestStopMinimal[]
): TripTracking {
  const [state, setState] = useState<ReturnType<typeof getTripTracking>>(() =>
    getTripTracking(tripId)
  );
  const [alertMessage, setAlertMessage] = useState<string | null>(null);

  const startTrip = useCallback(() => {
    const newState = setTripTrackingStarted(tripId);
    setState(newState);
  }, [tripId]);

  const endTrip = useCallback(() => {
    clearTripTracking(tripId);
    setState(null);
    setAlertMessage(null);
  }, [tripId]);

  const dismissAlert = useCallback(() => setAlertMessage(null), []);

  // Dakika cinsinden geçen süre (kalkıştan itibaren)
  const minutesSinceStart = state?.startedAt
    ? (Date.now() - new Date(state.startedAt).getTime()) / (60 * 1000)
    : null;

  const nextStopInfo =
    minutesSinceStart != null && restStops.length > 0
      ? (() => {
          const next = restStops.find(
            (s) => s.estimatedMinutesFromStart > minutesSinceStart
          );
          if (next) {
            const minutesUntil = next.estimatedMinutesFromStart - minutesSinceStart;
            return { stop: next, minutesUntil };
          }
          return null;
        })()
      : null;

  // 15 dk kala kontrolü ve bildirim
  useEffect(() => {
    if (!state || restStops.length === 0 || nextStopInfo == null) return;

    const { stop, minutesUntil } = nextStopInfo;
    if (minutesUntil <= 0) return;
    if (minutesUntil > NOTIFY_WHEN_MINUTES_LEFT) return;
    if (state.notifiedStopIds.includes(stop.id)) return;

    const message = `Mola yaklaşıyor: ${stop.name} — yaklaşık ${Math.round(minutesUntil)} dk sonra`;
    setAlertMessage(message);
    markStopNotified(tripId, stop.id);
    setState(getTripTracking(tripId));

    if (typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission === 'granted') {
        new Notification('Yolculuk Molası', { body: message });
      } else if (Notification.permission === 'default') {
        Notification.requestPermission().then((p) => {
          if (p === 'granted') new Notification('Yolculuk Molası', { body: message });
        });
      }
    }
  }, [state, tripId, restStops, nextStopInfo?.stop.id, nextStopInfo?.minutesUntil]);

  // Periyodik güncelleme (sıradaki mola bilgisi)
  const [nextStop, setNextStop] = useState<RestStopMinimal | null>(null);
  const [minutesUntilNextStop, setMinutesUntilNextStop] = useState<number | null>(null);

  useEffect(() => {
    if (nextStopInfo) {
      setNextStop(nextStopInfo.stop);
      setMinutesUntilNextStop(
        nextStopInfo.minutesUntil > 0 ? Math.round(nextStopInfo.minutesUntil) : null
      );
    } else {
      setNextStop(null);
      setMinutesUntilNextStop(null);
    }
  }, [nextStopInfo?.stop.id, nextStopInfo?.minutesUntil, nextStopInfo?.stop]);

  useEffect(() => {
    if (!state) return;
    const t = setInterval(() => {
      const updated = getTripTracking(tripId);
      setState(updated);
    }, CHECK_INTERVAL_MS);
    return () => clearInterval(t);
  }, [state, tripId]);

  return {
    isStarted: !!state,
    startedAt: state?.startedAt ?? null,
    nextStop,
    minutesUntilNextStop,
    startTrip,
    endTrip,
    alertMessage,
    dismissAlert,
  };
}
