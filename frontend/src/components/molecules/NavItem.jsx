import { Link } from 'react-router-dom'

export default function NavItem({ to, activo = false, children, ...rest }) {
  return (
    <Link to={to} className={`nav-item ${activo ? 'nav-item--active' : ''}`.trim()} {...rest}>
      {children}
    </Link>
  )
}
