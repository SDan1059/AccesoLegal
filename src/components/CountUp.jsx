import { useEffect, useState } from 'react';
import { useInView } from '../hooks/useInView.js';
import { prefersReducedMotion } from '../lib/media.js';

/* Número que cuenta desde 0 cuando entra en pantalla. */
export default function CountUp({ to, prefix = '', suffix = '', duration = 1400 }) {
  const [ref, inView] = useInView({ threshold: 0.3 });
  const [value, setValue] = useState(() => (prefersReducedMotion() ? to : 0));

  useEffect(() => {
    if (!inView) return undefined;
    if (!to || prefersReducedMotion()) {
      setValue(to);
      return undefined;
    }
    let raf = 0;
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / duration);
      setValue(Math.round(to * (1 - (1 - k) ** 3)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  return (
    <b ref={ref}>
      {prefix}
      {value}
      {suffix}
    </b>
  );
}
