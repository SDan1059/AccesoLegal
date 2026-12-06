# AccesoLegal

Sitio de AccesoLegal: abogacía completa y accesible. El caso se resuelve primero y el cliente lo paga después en abonos semanales.

Hecho con React + Vite. La balanza 3D usa Three.js.

## Correr en local

```bash
npm install
npm run dev      # http://localhost:5173
```

## Publicar

```bash
npm run build    # genera la carpeta dist/, lista para cualquier hosting estático
npm run preview  # revisa el build en local
```

## Dónde cambiar cosas

- **Textos y datos** (contacto, abogado, áreas, pasos, preguntas, montos de pago): `src/data/sitio.js`
- **Colores y tipografía**: variables al inicio de `src/styles.css`
- **Secciones**: `src/components/`
- **Balanza 3D**: `src/lib/scalesScene.js`
- **Ilustraciones**: `src/assets/`

El contexto del proyecto (idea, modelo de pago, decisiones de diseño) está en `CONTEXTO.md`.
