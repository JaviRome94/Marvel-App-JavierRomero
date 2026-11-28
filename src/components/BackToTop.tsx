import type { CSSProperties } from 'react';
import { useScrollProgress } from '@/hooks/useWindow';
import { ArrowUp } from './Icons';

export function BackToTop() {
  const progress = useScrollProgress();

  return (
    <button
      type='button'
      className={`to-top ${progress > 0.08 ? 'is-visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label='Volver arriba'
      style={{ '--p': progress } as CSSProperties}
    >
      <svg viewBox='0 0 48 48' className='to-top__ring' aria-hidden>
        <circle cx='24' cy='24' r='21' pathLength='1' />
      </svg>
      <ArrowUp width={18} height={18} />
    </button>
  );
}
