import { useLocation } from 'react-router-dom'
import NavItem from '../molecules/NavItem.jsx'
import NavDropdown from '../molecules/NavDropdown.jsx'
import { getProductos } from '../../content/productLoader.js'

export default function NavBar() {
  const { pathname } = useLocation()
  return (
    <nav className="nav" aria-label="Principal">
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
