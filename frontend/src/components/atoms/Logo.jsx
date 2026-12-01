import { Link } from 'react-router-dom'
import { SITE } from '../../config/site.js'
import logo from '../../assets/logo.png'

// Logo a la izquierda del nombre, del mismo tamaño que el texto (el tamaño se define con font-size en .logo).
export default function Logo({ compact = false }) {
  return (
    <Link to="/" className={`logo ${compact ? 'logo--compact' : ''}`.trim()} aria-label={`${SITE.nombre}, ir al inicio`}>
      <img className="logo__img" src={logo} alt="" width="320" height="312" />
      <span className="logo__text">{SITE.nombre}</span>
    </Link>
  )
}
