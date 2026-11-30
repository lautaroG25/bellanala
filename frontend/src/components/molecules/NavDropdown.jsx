import { useState } from 'react'
import NavItem from './NavItem.jsx'
import ProductThumb from './ProductThumb.jsx'
import Button from '../atoms/Button.jsx'
import { COLORES } from '../../config/site.js'

// "Productos ▾": al pasar el mouse (o enfocar con teclado) muestra 4 productos y "ver más".
export default function NavDropdown({ etiqueta, to, activo, productos }) {
  const [abierto, setAbierto] = useState(false)
  const cerrar = () => setAbierto(false)
  return (
    <div
      className="dropdown"
      onMouseEnter={() => setAbierto(true)}
      onMouseLeave={cerrar}
      onFocus={() => setAbierto(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) cerrar()
      }}
    >
      <NavItem to={to} activo={activo} onClick={cerrar}>
        {etiqueta} <span aria-hidden="true">▾</span>
      </NavItem>
      {abierto && productos.length > 0 && (
        <div className="dropdown__panel">
          <ul className="dropdown__grid">
            {productos.map((p, i) => (
              <li key={p.id}>
                <ProductThumb producto={p} color={COLORES[i % COLORES.length]} onClick={cerrar} />
              </li>
            ))}
          </ul>
          <Button to={to} size="sm" onClick={cerrar}>ver más</Button>
        </div>
      )}
    </div>
  )
}
