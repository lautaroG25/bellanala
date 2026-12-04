import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Logo from '../atoms/Logo.jsx'
import NavBar from './NavBar.jsx'

// Encabezado fijo: logo y nombre a la izquierda, menú y botón "Escribinos" a la derecha.
// En celular el menú se abre con el botón de hamburguesa.
export default function Header() {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const { key } = useLocation()

  // Al navegar (o tocar un enlace del menú) el menú se cierra; Escape también lo cierra.
  useEffect(() => setMenuAbierto(false), [key])
  useEffect(() => {
    if (!menuAbierto) return undefined
    const alTeclear = (e) => e.key === 'Escape' && setMenuAbierto(false)
    document.addEventListener('keydown', alTeclear)
    return () => document.removeEventListener('keydown', alTeclear)
  }, [menuAbierto])

  return (
    <header className="topbar">
      <div className="topbar__inner">
        <Logo compact />
        <button
          type="button"
          className="topbar__toggle"
          aria-expanded={menuAbierto}
          aria-controls="menu-principal"
          aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setMenuAbierto((v) => !v)}
        >
          <span className="topbar__bars" aria-hidden="true" />
        </button>
        <NavBar abierto={menuAbierto} />
      </div>
    </header>
  )
}
