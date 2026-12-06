import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import Tilt from './Tilt.jsx';
import { areas } from '../data/sitio.js';

export default function Areas() {
  return (
    <section id="areas" className="sec">
      <div className="wrap">
        <Reveal className="sec__head">
          <p className="kicker">Áreas de práctica</p>
          <h2>
            ¿En qué te <em>defendemos</em>?
          </h2>
          <p>Áreas de ejemplo; se ajustarán a lo que atiende el despacho.</p>
        </Reveal>
        <Reveal className="areas">
          {areas.map((a, i) => (
            <Tilt as="article" key={a.titulo} className="area glass">
              <span className={`area__ico${i % 2 ? ' area__ico--c' : ''}`}>
                <Icon name={a.icono} />
              </span>
              <h3>{a.titulo}</h3>
              <p>{a.texto}</p>
            </Tilt>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
