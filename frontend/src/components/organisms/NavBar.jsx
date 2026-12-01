import { useLocation } from 'react-router-dom'
import NavItem from '../molecules/NavItem.jsx'
import NavDropdown from '../molecules/NavDropdown.jsx'
import { getProductos } from '../../content/productLoader.js'

export default function NavBar({ abierto = false }) {
  const { pathname } = useLocation()
  return (
    <nav id="menu-principal" className={`nav ${abierto ? 'nav--open' : ''}`.trim()} aria-label="Principal">
      <NavItem to="/" activo={pathname === '/'}>Inicio</NavItem>
      <NavDropdown
        etiqueta="Productos"
        to="/productos"
        activo={pathname.startsWith('/productos')}
        productos={getProductos().slice(0, 4)}
      />
      <NavItem to="/#factory">Bellanala Factory</NavItem>
      <NavItem to="/#quienes-somos">¿Quiénes somos?</NavItem>
    </nav>
  )
}
