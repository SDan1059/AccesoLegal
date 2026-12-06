import { useEffect, useRef } from 'react';
import { hasFinePointer, prefersReducedMotion } from '../lib/media.js';

/* Esferas difuminadas + grano de fondo, y la luz suave que sigue al cursor. */
export default function Background() {
  const spotRef = useRef(null);

  useEffect(() => {
    const el = spotRef.current;
    if (!el || !hasFinePointer() || prefersReducedMotion()) return undefined;
    el.classList.add('on');
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 3;
    let x = tx;
    let y = ty;
    let raf = 0;
    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const loop = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.transform = `translate3d(${x}px,${y}px,0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    loop();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      el.classList.remove('on');
    };
  }, []);

  return (
    <>
      <div className="bg" aria-hidden="true">
        <span className="blob b1" />
        <span className="blob b2" />
        <span className="blob b3" />
        <span className="blob b4" />
        <span className="grain" />
      </div>
      <div className="spot" ref={spotRef} aria-hidden="true" />
    </>
  );
}
