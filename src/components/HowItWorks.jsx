import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import Tilt from './Tilt.jsx';
import { pasos } from '../data/sitio.js';

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="sec sec--light">
      <div className="wrap">
        <Reveal className="sec__head">
          <p className="kicker">Cómo funciona</p>
          <h2>
            Tres pasos. <em>Cero</em> letra chiquita.
          </h2>
          <p>Así trabajamos para que el dinero no sea lo que te deje sin defensa.</p>
        </Reveal>
        <Reveal as="ol" className="steps">
          {pasos.map((p, i) => (
            <Tilt as="li" key={p.titulo} className="step glass">
              <span className="step__ico">
                <Icon name={p.icono} />
              </span>
              <span className="step__n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </Tilt>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
