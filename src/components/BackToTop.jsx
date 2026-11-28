import React, { useEffect, useState } from 'react';
import { ArrowUp } from './Icons.jsx';

export default function BackToTop() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type='button'
      className={`to-top ${progress > 0.08 ? 'is-visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label='Volver arriba'
      style={{ '--p': progress }}
    >
      <svg viewBox='0 0 48 48' className='to-top__ring' aria-hidden>
        <circle cx='24' cy='24' r='21' pathLength='1' />
      </svg>
      <ArrowUp width={18} height={18} />
    </button>
  );
}
