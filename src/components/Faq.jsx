import Reveal from './Reveal.jsx';
import { faqs } from '../data/sitio.js';

export default function Faq() {
  return (
    <section id="faq" className="sec">
      <div className="wrap narrow">
        <Reveal className="sec__head">
          <p className="kicker">Preguntas frecuentes</p>
          <h2>
            Lo que todos <em>preguntan</em>
          </h2>
        </Reveal>
        <Reveal className="faq">
          {faqs.map((f) => (
            <details key={f.p} className="glass">
              <summary>{f.p}</summary>
              <p>{f.r}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
