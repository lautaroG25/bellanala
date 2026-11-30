import { Link } from 'react-router-dom'

// Botón en forma de pastilla. "to" = ruta interna, "href" = enlace externo (abre en pestaña nueva),
// "as='span'" = solo visual (para usar dentro de una tarjeta que ya es un enlace).
export default function Button({ to, href, as, color = 'blue', size = 'md', className = '', children, ...rest }) {
  const cls = `btn btn--${color} btn--${size} ${className}`.trim()
  if (as === 'span') return <span className={cls}>{children}</span>
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>
  if (href) return <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>
  return <button type="button" className={cls} {...rest}>{children}</button>
}
