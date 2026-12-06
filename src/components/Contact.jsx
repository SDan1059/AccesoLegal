import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import mazo from '../assets/mazo.svg';
import { contacto, waLink } from '../data/sitio.js';

export default function Contact() {
  return (
    <section id="contacto" className="sec">
      <div className="wrap">
        <Reveal className="cta-panel glass">
          <div>
            <p className="kicker">Contacto</p>
            <h2 className="h2">
              Hablemos de tu <em>caso</em>
            </h2>
            <p className="muted">
              Cuéntanos qué pasó. Te decimos qué se puede hacer y cuánto costaría, sin compromiso.
            </p>
            <div className="cta">
              <a className="btn-main" href={waLink()} target="_blank" rel="noopener noreferrer">
                <Icon name="chat" /> WhatsApp
              </a>
              <a className="btn-outline" href={`tel:${contacto.telefono}`}>
                <Icon name="phone" /> Llamar
              </a>
            </div>
            <ul className="contact">
              <li><Icon name="mail" /> {contacto.correo}</li>
              <li><Icon name="pin" /> {contacto.direccion}</li>
              <li><Icon name="clock" /> {contacto.horario}</li>
            </ul>
          </div>
          <img className="gavel" src={mazo} alt="Mazo de juez" />
        </Reveal>
      </div>
    </section>
  );
}
