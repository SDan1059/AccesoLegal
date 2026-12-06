/* =========================================================
   Contenido del sitio. Todo lo que diga "pendiente" o tenga ceros
   es plantilla: cámbialo aquí y se actualiza en toda la página.
   ========================================================= */

export const contacto = {
  whatsapp: '520000000000',          // pendiente: 52 + número a 10 dígitos, sin espacios
  telefono: '+520000000000',         // pendiente
  telefonoVisible: '00 0000 0000',   // pendiente
  correo: 'contacto@accesolegal.com.mx',
  direccion: 'Calle Ejemplo 123, Col. Centro, Ciudad', // pendiente
  horario: 'Lunes a viernes, 9:00 a 18:00',            // pendiente
};

export const waLink = (texto) =>
  `https://wa.me/${contacto.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;

export const pagos = {
  abonoMin: 150,
  abonoMax: 350,
  abonoPaso: 10,
  presupuestoMin: 5000,
  presupuestoMax: 60000,
  presupuestoPaso: 1000,
  ejemploPresupuesto: 20000,
  ejemploAbono: 200,
};

export const abogado = {
  nombre: 'Lic. Nombre',             // pendiente
  apellido: 'Apellido',              // pendiente (se muestra en itálica)
  rol: 'Abogado litigante · Fundador de AccesoLegal',
  cedula: '0000000',                 // pendiente
  experiencia: '+00 años de experiencia', // pendiente
  bio: [
    'Aquí irá la biografía: formación, años de experiencia, tipo de casos que ha llevado y por qué decidió crear AccesoLegal para que la justicia esté al alcance de todos.',
    'Texto de plantilla. Lo sustituiremos con la información real del abogado.',
  ],
  tags: ['Litigio', 'Juicios orales', 'Mediación', 'Asesoría'],
  foto: null, // pendiente: importa la foto real en Lawyer.jsx o pon aquí su ruta
};

export const nav = [
  { href: '#como-funciona', texto: 'Cómo funciona' },
  { href: '#calculadora', texto: 'Tu plan' },
  { href: '#areas', texto: 'Áreas' },
  { href: '#abogado', texto: 'Tu abogado' },
  { href: '#faq', texto: 'Preguntas' },
];

export const stats = [
  { valor: 0, prefijo: '$', texto: 'De anticipo' },
  { valor: pagos.abonoMin, prefijo: '$', texto: 'Abono desde / semana' },
  { valor: 100, sufijo: '%', texto: 'Del proceso contigo' },
];

export const pilares = [
  { icono: 'shield', titulo: 'Sin anticipo', texto: 'No pagas nada para empezar' },
  { icono: 'civil', titulo: 'Precio por escrito', texto: 'Sabes el total desde el día uno' },
  { icono: 'calendar', titulo: 'Abonos semanales', texto: `De $${pagos.abonoMin} a $${pagos.abonoMax}, tú eliges` },
  { icono: 'scale', titulo: 'Abogado titulado', texto: 'Con cédula profesional' },
];

export const pasos = [
  {
    icono: 'chat',
    titulo: 'Cuéntanos tu caso',
    texto: 'Platicamos por WhatsApp o en persona. Revisamos tu situación y te decimos qué se puede hacer.',
  },
  {
    icono: 'civil',
    titulo: 'Firmamos tu presupuesto',
    texto: `Te damos el costo total por escrito y eliges el abono semanal que te acomoda, de $${pagos.abonoMin} a $${pagos.abonoMax}.`,
  },
  {
    icono: 'check',
    titulo: 'Resolvemos y pagas después',
    texto: 'Llevamos tu caso hasta el final. Ya resuelto, empiezas a pagar en abonos semanales.',
  },
];

/* Áreas de ejemplo: ajustar a lo que atiende el despacho.
   Las tres primeras salen también como tarjetas en el hero. */
export const areas = [
  { icono: 'laboral', titulo: 'Laboral', texto: 'Despidos injustificados, finiquitos, liquidaciones y demandas laborales.' },
  { icono: 'familiar', titulo: 'Familiar', texto: 'Divorcios, pensión alimenticia, guarda y custodia, convivencias.' },
  { icono: 'penal', titulo: 'Penal', texto: 'Defensa en procesos penales y acompañamiento desde la denuncia.' },
  { icono: 'civil', titulo: 'Civil', texto: 'Contratos, cobros, arrendamientos y reclamaciones por daños.' },
  { icono: 'inmob', titulo: 'Inmobiliario', texto: 'Escrituración, regularización de predios y juicios de propiedad.' },
  { icono: 'suces', titulo: 'Sucesiones', texto: 'Testamentos, juicios intestamentarios y herencias.' },
];

export const faqs = [
  {
    p: '¿De verdad no pago nada al inicio?',
    r: 'Así es. El presupuesto se acuerda al inicio, pero los abonos empiezan cuando tu caso queda resuelto. Los gastos externos (derechos, peritajes, copias certificadas) están por confirmar.',
  },
  {
    p: '¿Cuánto tiempo tardaré en pagar?',
    r: 'Depende del presupuesto y del abono que elijas. Por ejemplo, $20,000 en abonos de $200 son 100 semanas. Usa la calculadora para ver tu caso.',
  },
  { p: '¿Hay intereses o penalizaciones?', r: 'Por confirmar con el despacho. Todo quedará por escrito antes de empezar.' },
  { p: '¿Qué pasa si mi caso no se resuelve a mi favor?', r: 'Por confirmar con el despacho. Esta condición se definirá en el contrato.' },
  { p: '¿Cómo empiezo?', r: 'Escríbenos por WhatsApp o llámanos. Te respondemos y revisamos tu caso.' },
];
