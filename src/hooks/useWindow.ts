import { useSyncExternalStore } from 'react';

// Suscripciones a eventos de ventana con useSyncExternalStore:
// sin estados duplicados ni efectos que sincronizar a mano.

const subscribeScroll = (callback: () => void) => {
  window.addEventListener('scroll', callback, { passive: true });
  window.addEventListener('resize', callback);
  return () => {
    window.removeEventListener('scroll', callback);
    window.removeEventListener('resize', callback);
  };
};

/** true cuando la página se ha desplazado más de `offset` píxeles. */
export const useScrolledPast = (offset: number) => useSyncExternalStore(subscribeScroll, () => window.scrollY > offset);

/** Progreso de lectura de 0 a 1 (redondeado para evitar renders innecesarios). */
export const useScrollProgress = () =>
  useSyncExternalStore(subscribeScroll, () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    return max > 0 ? Math.round((window.scrollY / max) * 200) / 200 : 0;
  });

export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (callback) => {
      const mq = window.matchMedia(query);
      mq.addEventListener('change', callback);
      return () => mq.removeEventListener('change', callback);
    },
    () => window.matchMedia(query).matches,
  );
}
