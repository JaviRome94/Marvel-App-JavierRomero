import React, { useEffect, useState } from 'react';
import useInView from '../hooks/useInView.js';

// Número que "cuenta" hasta su valor cuando aparece en pantalla.
export default function Counter({ to, suffix = '', duration = 1600 }) {
  const [ref, visible] = useInView();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!visible) return undefined;
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - p) ** 3;
      setValue(Math.round(to * eased));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, to, duration]);

  return (
    <span ref={ref}>
      {value.toLocaleString('es')}
      {suffix}
    </span>
  );
}
