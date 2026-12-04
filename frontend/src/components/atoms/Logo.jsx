import { Link } from 'react-router-dom'
import { SITE } from '../../config/site.js'
import logo from '../../assets/logo.png'

const COLORES_LUCES = ['#e8505b', '#f6c744', '#4fb477', '#4a90d9', '#e8505b', '#f6c744', '#4fb477', '#4a90d9', '#e8505b']

// Arbolito de Navidad dibujado en SVG (decorativo).
function Arbolito() {
  return (
    <svg className="logo__arbol" viewBox="0 0 40 48" width="40" height="48" aria-hidden="true">
      <path d="M20 1l3 6.500 7 .800-5.200 4.800 1.500 7L20 16.500 13.700 20.100l1.500-7L10 8.300l7-.800z" fill="#f6c744" transform="translate(0 -1) scale(.9) translate(2 1)" />
      <path d="M20 8 32 22H8z" fill="#3f8f5b" />
      <path d="M20 16 35 33H5z" fill="#357a4d" />
      <path d="M20 25 38 44H2z" fill="#2e6b43" />
      <rect x="17" y="43" width="6" height="5" rx="1" fill="#8a5a3c" />
      <circle cx="17" cy="30" r="1.800" fill="#e8505b" />
      <circle cx="24" cy="36" r="1.800" fill="#f6c744" />
      <circle cx="13" cy="39" r="1.800" fill="#4a90d9" />
      <circle cx="28" cy="40" r="1.800" fill="#e8505b" />
    </svg>
  )
}

// Logo a la izquierda del nombre, del mismo tamaño que el texto (el tamaño se define con font-size en .logo).
// Con SITE.navidad: luces de colores sobre el nombre y un arbolito al final.
export default function Logo({ compact = false }) {
  const navidad = SITE.navidad
  const cls = ['logo', compact && 'logo--compact', navidad && 'logo--navidad'].filter(Boolean).join(' ')
  return (
    <Link to="/" className={cls} aria-label={`${SITE.nombre}, ir al inicio`}>
      <img className="logo__img" src={logo} alt="" width="320" height="312" />
      <span className="logo__text">
        {SITE.nombre}
        {navidad && (
          <span className="logo__luces" aria-hidden="true">
            {COLORES_LUCES.map((c, i) => (
              <i key={i} style={{ '--c': c, '--d': `${(i % 4) * 0.35}s` }} />
            ))}
          </span>
        )}
      </span>
      {navidad && <Arbolito />}
    </Link>
  )
}
