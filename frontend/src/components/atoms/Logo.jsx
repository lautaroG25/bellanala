import { Link } from 'react-router-dom'
import { SITE } from '../../config/site.js'

export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label={`${SITE.nombre}, ir al inicio`}>
      {SITE.nombre}
    </Link>
  )
}
