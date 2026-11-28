import { useState } from 'react';

/**
 * Devuelve un ref callback y si el elemento ya entró en pantalla.
 * Usa la limpieza de refs de React 19 (el callback devuelve su cleanup).
 */
export function useInView<T extends Element>(threshold = 0.15) {
  const [visible, setVisible] = useState(false);

  const ref = (node: T | null) => {
    if (!node || visible) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  };

  return [ref, visible] as const;
}
