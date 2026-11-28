import { useEffect, useRef } from 'react';
import { useStore } from '@/store/context';
import { BoltIcon, CheckIcon, HeartIcon } from './Icons';

/**
 * Notificaciones en un popover nativo: así quedan por encima incluso
 * de los <dialog> abiertos (todos viven en la "top layer" del navegador).
 */
export function Toasts() {
  const { toasts } = useStore();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.matches(':popover-open')) el.hidePopover();
    if (toasts.length > 0) el.showPopover(); // reabrir lo sube al tope de la top layer
  }, [toasts]);

  return (
    <div ref={ref} popover='manual' className='toasts' role='status' aria-live='polite'>
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast--${t.tone}`}>
          {t.tone === 'success' && <CheckIcon width={16} height={16} />}
          {t.tone === 'love' && <HeartIcon filled width={16} height={16} />}
          {t.tone === 'info' && <BoltIcon width={16} height={16} />}
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}
