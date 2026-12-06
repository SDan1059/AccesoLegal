import { useTilt } from '../hooks/useTilt.js';

/* Tarjeta que se inclina en 3D con el mouse. */
export default function Tilt({ as: Tag = 'div', max = 8, className = '', children, ...rest }) {
  const ref = useTilt(max);
  return (
    <Tag ref={ref} className={`tilt${className ? ` ${className}` : ''}`} {...rest}>
      {children}
    </Tag>
  );
}
