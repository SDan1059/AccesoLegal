import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import columna from '../assets/columna.svg';
import fotoTemporal from '../assets/abogado.svg';
import { abogado } from '../data/sitio.js';

export default function Lawyer() {
  return (
    <section id="abogado" className="sec">
      <img className="column-deco" src={columna} alt="" aria-hidden="true" />
      <div className="wrap lawyer">
        <Reveal className="portrait">
          <div className="portrait__arch">
            <img src={abogado.foto || fotoTemporal} alt={abogado.foto ? `${abogado.nombre} ${abogado.apellido}` : 'Foto del abogado (pendiente)'} />
          </div>
          <span className="chip glass c1">
            <Icon name="shield" /> Cédula {abogado.cedula}
          </span>
          <span className="chip glass c2">
            <Icon name="clock" /> {abogado.experiencia}
          </span>
        </Reveal>
        <Reveal>
          <p className="kicker">Conoce a tu abogado</p>
          <h2 className="h2">
            {abogado.nombre} <em>{abogado.apellido}</em>
          </h2>
          <p className="role">{abogado.rol}</p>
          {abogado.bio.map((parrafo) => (
            <p key={parrafo} className="muted">{parrafo}</p>
          ))}
          <ul className="tags">
            {abogado.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
