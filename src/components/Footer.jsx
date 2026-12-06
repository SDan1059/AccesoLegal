import logo from '../assets/logo.svg';
import Icon from './Icon.jsx';
import { waLink } from '../data/sitio.js';

export default function Footer() {
  return (
    <>
      <footer className="foot">
        <div className="wrap foot__in">
          <a className="brand" href="#inicio">
            <img src={logo} alt="" width="32" height="32" />
            <span><b>AccesoLegal</b></span>
          </a>
          <p>
            © {new Date().getFullYear()} AccesoLegal · <a href="#">Aviso de privacidad</a> · <a href="#">Términos</a>
          </p>
        </div>
      </footer>
      <a className="wa" href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp">
        <Icon name="chat" />
      </a>
    </>
  );
}
