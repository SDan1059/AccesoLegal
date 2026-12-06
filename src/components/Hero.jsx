import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import Tilt from './Tilt.jsx';
import CountUp from './CountUp.jsx';
import Scales3D from './Scales3D.jsx';
import { areas, pagos, pilares, stats } from '../data/sitio.js';

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <Reveal as="h1" className="mega">
          Justicia <span className="grad">sin anticipos.</span>
        </Reveal>
        <Reveal as="p" className="mega-sub">Primero resolvemos tu caso. Después pagas a tu ritmo.</Reveal>

        <Reveal className="frame glass">
          <div className="frame__left">
            <p className="eyebrow">Abogacía completa</p>
            <h2 className="hero__h">
              Defensa legal que <em>sí</em> puedes pagar
            </h2>
            <p className="lead">
              Acordamos un presupuesto por escrito, llevamos tu caso hasta el final y, ya resuelto, lo pagas en
              abonos semanales desde ${pagos.abonoMin}.
            </p>
            <div className="cta">
              <a className="btn-main" href="#contacto">
                Cuéntanos tu caso <Icon name="arrow" />
              </a>
            </div>
            <ul className="stats">
              {stats.map((s) => (
                <li key={s.texto}>
                  <CountUp to={s.valor} prefix={s.prefijo} suffix={s.sufijo} />
                  <span>{s.texto}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="stage">
            <Scales3D />
            <div className="stage__side">
              <p className="stage__txt">
                Justicia<br /> que sí<br /> puedes<br /> pagar
              </p>
              <a className="round-btn" href="#como-funciona" aria-label="Ver cómo funciona">
                <Icon name="arrow" />
              </a>
            </div>
          </div>

          <div className="frame__cards">
            {areas.slice(0, 3).map((a, i) => (
              <Tilt as="a" key={a.titulo} className="mini glass" href="#areas">
                <span className={`mini__ico${i % 2 ? ' mini__ico--c' : ''}`}>
                  <Icon name={a.icono} />
                </span>
                <span className="mini__lbl">
                  {a.titulo} <Icon name="arrow" />
                </span>
              </Tilt>
            ))}
          </div>
        </Reveal>

        {/* Pilares, como las muestras de color de la referencia */}
        <Reveal className="swatches">
          {pilares.map((p, i) => (
            <div key={p.titulo} className={`sw sw--${i + 1}`}>
              <Icon name={p.icono} />
              <div>
                <b>{p.titulo}</b>
                <small>{p.texto}</small>
              </div>
            </div>
          ))}
        </Reveal>
        <p className="tagline">Defensa legal · Pagos a tu ritmo · Para todos</p>
      </div>
    </section>
  );
}
