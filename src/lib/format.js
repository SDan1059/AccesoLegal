export const pesos = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  maximumFractionDigits: 0,
});

/* Semanas y plazo aproximado para pagar un presupuesto con un abono semanal. */
export function calcularPlazo(presupuesto, abono) {
  const semanas = Math.ceil(presupuesto / abono);
  const meses = semanas / 4.345;
  const texto =
    meses >= 24
      ? `${Number((meses / 12).toFixed(1))} años aprox.`
      : `${Math.round(meses)} meses aprox.`;
  return { semanas, texto };
}
