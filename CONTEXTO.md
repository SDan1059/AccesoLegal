# AccesoLegal: contexto del proyecto

Última actualización: 2026-11-23. Documento vivo: se actualiza con cada idea nueva.

## 1. Qué es
- **Nombre:** AccesoLegal
- **Cliente:** amigo abogado de Dan (nombre y datos pendientes).
- **Idea central:** servicio de abogacía **completo** para público de **escasos recursos**, con **pagos semanales accesibles de $150 a $350 MXN**, pagando **una vez resuelto el caso** (el caso se atiende y se paga en abonos).
- **Dominio futuro:** `accesolegal.com.mx`, con correos `@accesolegal.com.mx`. Por ahora **todo en local**, sin dominio ni hosting.

## 2. Alcance de la primera versión
- Presentar la idea principal (propuesta de valor y cómo funcionan los pagos).
- Sección del abogado: biografía y foto.
- Contacto: **datos de plantilla** por ahora (placeholders), cambiables después.
- Colores y tipografía: pendientes de definir (ver recomendaciones abajo).

## 3. Decisiones tomadas
- Proyecto en carpeta propia: `Desktop\AccesoLegal`.
- Desarrollo local, contenido con plantillas.
- ~~Paleta pastel~~ (v1, descartada el 2026-11-23).
- **Dirección visual v2 (vigente):** estilo moderno, "cabrón" y confiable, **oscuro con efecto cristal (glassmorphism)**. Sin azul marino.
  - Referencia 1 (layout + interacción): marco de cristal con texto a la izquierda, panel central en **arco** con imagen, **3 tarjetas laterales** con flecha, fila de estadísticas, botón pill lima, fila de "swatches" de color abajo.
  - Referencia 2 (estética): tarjeta de cristal cian esmerilado, filas de datos tipo tabla, círculos de color apilados, esferas 3D difuminadas de fondo.
  - **Paleta:** verde muy oscuro `#06110D`/`#0F1F16`, lima `#A7F432`, blanco verdoso `#EAF3E7`, teal `#3B8F7B`, cian `#1EC1CB`.
  - **Tipografía:** Sora (títulos), Inter (texto), Instrument Serif itálica (acentos).
  - Elementos legales: balanza 3D (Three.js), ilustraciones SVG propias (balanza, mazo, columna, logo), íconos por área.
- **Paleta definitiva (2026-11-23): burdeos.** La verde se descartó y se borró (CSS, ilustraciones y selector). Mismo layout y cristal de la v2, con colores tipo vino. Referencias: tarjeta de cristal "Burgundy" (`#1A0A0F`, vino, rosa, rosa pálido) y cartel crema + burdeos con titular condensado.
  - **Colores:** fondo `#12060A`/`#1A0A0F`, vino `#7A1828`, rosa `#C25A6A`, rosa pálido `#F3CDD3`, crema `#EDE3D2` (botones), texto `#F4E9E4`.
  - **Tipografía:** Anton (titular gigante condensado), Playfair Display (títulos), Inter (texto), IBM Plex Mono (etiquetas).
  - Sección "Cómo funciona" en **crema con texto burdeos**, como el cartel.
  - Balanza 3D en tonos oro rosa / champán.
- Aprobado el estudio de referencias.
- **Modelo de pago (definido):** se presupuesta un monto inicial (ej. $20,000). El abogado **resuelve el caso primero**. Después, el cliente **paga ese monto en abonos semanales** (ej. $200/semana). Ejemplo: $20,000 / $200 = 100 semanas (~23 meses). El rango de abono semanal es $150 a $350.
- Fecha 2026-11-23: se empieza el código (una sola página, HTML/CSS/JS simple).

## 4. Pendientes por definir
- Nombre completo, cédula, especialidades y ciudad del abogado.
- Qué casos cubre (laboral, familiar, penal, civil...) y cuáles no.
- Cómo se fija el presupuesto por tipo de caso y si hay plazo máximo de pago, intereses o penalización por atraso (hoy se asume sin intereses; confirmar).
- Canal principal de contacto (recomendado: WhatsApp).
- Logo (si hay), fotos, textos reales.
- Aviso de privacidad y términos (importante en servicios legales).

## 5. Investigación de referencias
Los resultados en línea fueron sobre todo guías generales y blogs de agencias; no encontré un competidor directo con pago semanal en México. Eso refuerza que el modelo es diferenciador.

| Fuente | Lo destacable |
|---|---|
| [Justia Avanza (colores)](https://avanza.justia.com/como-elegir-una-combinacion-exitosa-de-colores-para-el-sitio-web-de-tu-firma-legal) | Colores suaves y amigables funcionan para público que llega con problemas personales; probar el contraste para legibilidad. |
| [Attorney at Work: tendencias 2026](https://www.attorneyatwork.com/law-firm-website-design-trends/) | La credibilidad pesa más que la novedad; los sliders y las fotos de stock genéricas restan confianza. |
| [HTMLBurger: sitios legales](https://htmlburger.com/blog/legal-websites-guide/) | En sectores de confianza, primero la legibilidad y luego la estética. |
| [Law Firm Sites](https://lawfirmsites.com/2022-web-design-dos-and-donts) | Azul marino, dorado, negro y blanco son las paletas clásicas que comunican seriedad. |
| [Paper Street: tendencias](https://www.paperstreet.com/blog/2026-law-firm-website-design-trends/) | Diseños limpios, tipografía grande, fotografía real. |
| [OWDT: confianza](https://owdt.com/article/web-design-for-law-firms/) | Mostrar testimonios y resultados de casos de forma visible. |
| [Converge: 10 diseños](https://enter.converge.ai/page/es-ES/blog/law-firm-website-design) | Equilibrio entre calidez y profesionalismo. |
| [JD Supra](https://jdsupra.com/legalnews/5-website-design-ideas-to-consider-for-6864458) | Algunas firmas usan color más audaz para diferenciarse de las tradicionales. |
| [BID: El Abogado en Tu Casa](https://publications.iadb.org/publications/spanish/document/Reduciendo-la-brecha-de-acceso-a-los-servicios-jur%C3%ADdicos-en-la-Ciudad-de-M%C3%A9xico-La-experiencia-de-%E2%80%9CEl-Abogado-en-Tu-Casa%E2%80%9D.pdf) | Mucha gente de bajos recursos no sabe que tiene opciones legales: hay que **explicar** el servicio de forma muy simple. |
| [Abogados en CDMX](https://abogadosencdmx.com/) | Competidor típico: despacho tradicional, primera asesoría y precios poco claros. AccesoLegal puede ganar con **precio transparente**. |

Dato útil: según Justia, cerca del 53% de las visitas a sitios legales vienen de celular. Por eso, **mobile-first**.

## 6. Recomendación de identidad visual (propuesta, por aprobar)
Objetivo: transmitir **confianza legal** sin verse caro ni intimidante para el público.

**Opción A (recomendada): "Confianza cálida"**
- Azul marino `#1F3A5F` (seriedad)
- Verde esmeralda `#2E8B6E` (acceso, solución, "luz verde")
- Crema `#FAF6EE` (fondo cálido)
- Dorado suave `#C9A227` (detalles y botones secundarios)
- Texto `#1B1F27`

**Opción B: "Clásico moderno"**: marino, blanco y dorado. Más tradicional, menos diferenciador.

**Opción C: "Cercano"**: turquesa, naranja cálido y gris. Más amigable, menos solemne.

**Tipografía:**
- Títulos: **Fraunces** o **Merriweather** (serif, da peso legal).
- Texto: **Nunito Sans** o **Inter** (muy legible en celular).
- Tamaño base 17 a 18px y contraste alto, pensando en personas mayores o con pantallas básicas.

## 7. Estructura propuesta del sitio (una sola página)
1. Hero: promesa clara + "desde $150 a la semana" + botón de WhatsApp.
2. Cómo funciona (3 pasos: cuéntanos tu caso, te damos plan de pagos, resolvemos).
3. Tabla de planes ($150 / $250 / $350, a definir).
4. Casos que atendemos.
5. Conoce a tu abogado (biografía).
6. Preguntas frecuentes.
7. Contacto (plantilla) y pie de página con aviso de privacidad.

## 8. Notas técnicas
- **Desde 2026-12-06 el sitio es React 19 + Vite 8** (antes HTML/CSS/JS simple). Repo: `github.com/SDan1059/AccesoLegal`, rama `main`.
- Correr: `npm install` y `npm run dev` → http://localhost:5173. Build para hosting estático: `npm run build` (sale en `dist/`).
- **Contenido editable en un solo archivo: `src/data/sitio.js`** (contacto, WhatsApp, abogado, áreas, pasos, pilares, preguntas, montos mínimos/máximos de pago). Lo marcado como "pendiente" es plantilla.
- Componentes en `src/components/`: `Nav`, `Hero` (con `Scales3D`, contadores y pilares), `HowItWorks`, `Calculator`, `Areas`, `Lawyer`, `Faq`, `Contact`, `Footer` (incluye botón flotante de WhatsApp), `Background` (esferas + luz de cursor), y utilitarios `Icon`, `Reveal`, `Tilt`, `CountUp`.
- Hooks: `useInView` (aparición al hacer scroll) y `useTilt` (inclinación 3D de tarjetas).
- Balanza 3D: `src/lib/scalesScene.js` con Three.js 0.187 (npm). Se carga aparte con `import()` para no frenar la primera carga; mientras carga o sin WebGL se ve `src/assets/balanza.svg`.
- Estilos: `src/styles.css` (mismo CSS de la versión anterior); colores y fuentes en las variables de `:root`.
- `src/assets/`: `logo.svg`, `balanza.svg`, `mazo.svg`, `columna.svg`, `abogado.svg` (silueta temporal hasta tener foto real). Favicon en `public/favicon.svg`.
- `legacy/`: copia de la versión HTML anterior, solo como respaldo. Se puede borrar cuando la versión React esté guardada en Git.
- La calculadora arma un mensaje de WhatsApp con el monto y el abono elegidos.
- Respeta "reducir movimiento" del sistema (sin animaciones, balanza fija).
- Placeholders pendientes: número de WhatsApp (`520000000000`), nombre, cédula, años de experiencia, biografía, foto, dirección, áreas reales.
