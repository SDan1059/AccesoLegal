import { useEffect, useRef, useState } from 'react';
import balanza from '../assets/balanza.svg';
import { prefersReducedMotion } from '../lib/media.js';

/* Arco con la balanza 3D. Three.js se carga aparte (no frena la primera carga);
   mientras tanto, o si no hay WebGL, se ve la ilustración SVG. */
export default function Scales3D() {
  const archRef = useRef(null);
  const canvasRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let scene = null;
    import('../lib/scalesScene.js')
      .then(({ createScalesScene }) => {
        if (cancelled) return;
        scene = createScalesScene(canvasRef.current, archRef.current, { reduce: prefersReducedMotion() });
        if (scene) setReady(true);
      })
      .catch(() => {
        /* sin 3D: se queda la ilustración */
      });
    return () => {
      cancelled = true;
      if (scene) scene.dispose();
      setReady(false);
    };
  }, []);

  return (
    <div className={`arch${ready ? ' is-3d' : ''}`} ref={archRef}>
      <img className="arch__fallback" src={balanza} alt="Balanza de la justicia" />
      <canvas id="scales3d" ref={canvasRef} role="img" aria-label="Balanza de la justicia en 3D" />
    </div>
  );
}
