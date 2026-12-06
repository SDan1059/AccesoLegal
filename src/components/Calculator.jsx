import { useState } from 'react';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import Tilt from './Tilt.jsx';
import { pagos, waLink } from '../data/sitio.js';
import { calcularPlazo, pesos } from '../lib/format.js';

const pct = (v, min, max) => `${((v - min) / (max - min)) * 100}%`;

export default function Calculator() {
  const [monto, setMonto] = useState(pagos.ejemploPresupuesto);
  const [abono, setAbono] = useState(pagos.ejemploAbono);
  const { semanas, texto } = calcularPlazo(monto, abono);
  const mensaje = `Hola, me interesa un plan de ${pesos.format(monto)} en abonos de ${pesos.format(abono)} por semana.`;

  return (
    <section id="calculadora" className="sec sec--calc">
      <span className="orb o1" aria-hidden="true" />
      <span className="orb o2" aria-hidden="true" />
      <span className="orb o3" aria-hidden="true" />
      <div className="wrap calc">
        <Reveal>
          <p className="kicker">Calculadora</p>
          <h2 className="h2">
            Arma tu <em>plan</em> de pagos
          </h2>
          <p className="muted">
            Mueve los controles y mira cuánto pagarías. Los montos son de ejemplo; tu presupuesto real se acuerda
            por escrito.
          </p>
          <form className="sliders glass" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="monto">
              <span>Presupuesto del caso</span>
              <output htmlFor="monto">{pesos.format(monto)}</output>
            </label>
            <input
              id="monto"
              type="range"
              min={pagos.presupuestoMin}
              max={pagos.presupuestoMax}
              step={pagos.presupuestoPaso}
              value={monto}
              onChange={(e) => setMonto(Number(e.target.value))}
              style={{ '--p': pct(monto, pagos.presupuestoMin, pagos.presupuestoMax) }}
            />
            <label htmlFor="abono">
              <span>Abono semanal</span>
              <output htmlFor="abono">{pesos.format(abono)}</output>
            </label>
            <input
              id="abono"
              type="range"
              min={pagos.abonoMin}
              max={pagos.abonoMax}
              step={pagos.abonoPaso}
              value={abono}
              onChange={(e) => setAbono(Number(e.target.value))}
              style={{ '--p': pct(abono, pagos.abonoMin, pagos.abonoMax) }}
            />
          </form>
        </Reveal>

        <Reveal>
          <Tilt className="ccard" max={5}>
            <Icon name="scale" className="ccard__mark" />
            <h3>Tu plan</h3>
            <hr />
            <dl className="crows" aria-live="polite">
              <dt>Presupuesto</dt>
              <dd>{pesos.format(monto)}</dd>
              <dt>Abono</dt>
              <dd>{pesos.format(abono)} / semana</dd>
              <dt>Plazo</dt>
              <dd>
                {semanas} semanas · {texto}
              </dd>
              <dt>Anticipo</dt>
              <dd>$0</dd>
            </dl>
            <div className="dots" aria-hidden="true">
              <i /><i /><i /><i />
            </div>
            <a className="btn-glass" href={waLink(mensaje)} target="_blank" rel="noopener noreferrer">
              Lo quiero así
            </a>
            <p className="ccard__note">Sin intereses en este ejemplo. Empiezas a pagar cuando tu caso esté resuelto.</p>
          </Tilt>
        </Reveal>
      </div>
    </section>
  );
}
